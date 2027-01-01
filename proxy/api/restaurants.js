// Lets the Twiggy site read Swiggy's restaurant list, which browsers block
// cross-origin. It makes this one fixed request and nothing else.
// Menus aren't proxied: Swiggy puts a bot check in front of them.

const LIST_URL =
  "https://www.swiggy.com/dapi/restaurants/list/v5?lat=17.0005383&lng=81.8040345&is-seo-homepage-enabled=true&page_type=DESKTOP_WEB_LISTING";

// Swiggy lays the list out differently for phones, so for them ask for the
// desktop version, like a browser's "Request desktop site".
const DESKTOP_AGENT =
  "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0 Safari/537.36";

const ALLOWED_ORIGINS = [
  "https://pavankusunuri.github.io",
  "http://localhost:1234",
];

// Only what the app shows is passed on.
const FIELDS = [
  "id",
  "name",
  "cloudinaryImageId",
  "cuisines",
  "avgRating",
  "areaName",
  "locality",
  "costForTwo",
  "veg",
  "aggregatedDiscountInfoV3",
  "sla",
];

const pick = ({ info, cta }) => ({
  info: Object.fromEntries(FIELDS.map((field) => [field, info[field]])),
  cta: { link: cta?.link },
});

export default async function handler(req, res) {
  const { origin } = req.headers;
  res.setHeader("Vary", "Origin");
  if (ALLOWED_ORIGINS.includes(origin)) {
    res.setHeader("Access-Control-Allow-Origin", origin);
  }
  if (req.method !== "GET") {
    return res.status(405).json({ error: "Only GET is supported" });
  }

  const agent = req.headers["user-agent"] ?? "";

  try {
    const upstream = await fetch(LIST_URL, {
      headers: {
        accept: "application/json",
        "user-agent": /Mobi/.test(agent) ? DESKTOP_AGENT : agent,
      },
      signal: AbortSignal.timeout(7000),
    });
    // A bot check answers 202, which counts as "ok", so look for 200 exactly.
    if (upstream.status !== 200) {
      throw new Error(`Swiggy answered ${upstream.status}`);
    }

    const json = await upstream.json();
    const restaurants = (json?.data?.cards ?? []).flatMap((card) =>
      (card?.card?.card?.gridElements?.infoWithStyle?.restaurants ?? []).map(pick)
    );
    if (restaurants.length === 0) throw new Error("No restaurants in the list");

    // Cached at Vercel's edge, so most visits never reach Swiggy.
    res.setHeader(
      "Cache-Control",
      "public, max-age=0, s-maxage=600, stale-while-revalidate=3600"
    );
    // Same shape as Swiggy's response, so the app parses both the same way.
    return res.status(200).json({
      data: {
        cards: [
          { card: { card: { gridElements: { infoWithStyle: { restaurants } } } } },
        ],
      },
    });
  } catch (error) {
    console.warn(error);
    res.setHeader("Cache-Control", "no-store");
    return res.status(502).json({ error: "Swiggy's list couldn't be loaded" });
  }
}
