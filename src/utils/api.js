import { LIST_URL, MENU_URL } from "./constants";
import { SAMPLE_RESTAURANTS, sampleMenu } from "./sampleData";

// Swiggy moves things around inside its response, so search all the cards
// for what we need instead of reading fixed positions.

const toRestaurant = (info) => {
  const cost = info.costForTwoMessage ?? info.costForTwo;
  const discount = info.aggregatedDiscountInfoV3;
  return {
    id: info.id,
    name: info.name,
    imageId: info.cloudinaryImageId,
    cuisines: info.cuisines ?? [],
    rating: Number(info.avgRating) || 0,
    deliveryTime: info.sla?.deliveryTime,
    area: info.areaName || info.locality || "",
    costForTwo:
      typeof cost === "string" ? Number(cost.replace(/\D/g, "")) || null : null,
    isVeg: Boolean(info.veg),
    offer: [discount?.header, discount?.subHeader].filter(Boolean).join(" "),
  };
};

const toDish = (info) => ({
  id: info.id,
  name: info.name,
  description: info.description ?? "",
  imageId: info.imageId,
  price: (info.price ?? info.defaultPrice ?? 0) / 100,
  isVeg: info.isVeg === 1 || info.itemAttribute?.vegClassifier === "VEG",
});

export const parseRestaurants = (json) => {
  const byId = new Map();
  (json?.data?.cards ?? []).forEach((card) => {
    const list =
      card?.card?.card?.gridElements?.infoWithStyle?.restaurants ?? [];
    list.forEach(({ info, cta }) => {
      if (!info?.id || byId.has(info.id)) return;
      const link = cta?.link?.startsWith("https://www.swiggy.com/")
        ? cta.link
        : undefined;
      byId.set(info.id, { ...toRestaurant(info), link });
    });
  });
  return [...byId.values()];
};

export const parseMenu = (json) => {
  const cards = json?.data?.cards ?? [];
  const info = cards.map((c) => c?.card?.card?.info).find((i) => i?.name);
  const groups =
    cards.find((c) => c?.groupedCard)?.groupedCard?.cardGroupMap?.REGULAR
      ?.cards ?? [];

  const categories = groups.flatMap((group) => {
    const category = group?.card?.card;
    // Some categories hold sub-categories rather than dishes.
    const sections = category?.categories
      ? category.categories.map((sub) => ({
          ...sub,
          title: `${category.title} - ${sub.title}`,
        }))
      : [category];
    return sections
      .filter((section) => section?.itemCards?.length)
      .map((section) => ({
        title: section.title,
        items: section.itemCards.map(({ card }) => toDish(card.info)),
      }));
  });

  if (!info || categories.length === 0) return null;
  return { restaurant: toRestaurant(info), categories };
};

const fetchJson = async (url) => {
  const response = await fetch(url, { signal: AbortSignal.timeout(8000) });
  if (!response.ok) throw new Error(`Request failed: ${response.status}`);
  return response.json();
};

let cachedList = null;

export const getCachedRestaurants = () => cachedList;

// Falls back to sample restaurants when the live list can't be loaded.
export const loadRestaurants = async () => {
  try {
    const restaurants = parseRestaurants(await fetchJson(LIST_URL));
    if (restaurants.length) {
      cachedList = { restaurants, isSample: false };
      return cachedList;
    }
  } catch (error) {
    console.warn("Could not load live restaurants:", error);
  }
  cachedList = { restaurants: SAMPLE_RESTAURANTS, isSample: true };
  return cachedList;
};

export const findRestaurant = async (id) => {
  const { restaurants } = cachedList ?? (await loadRestaurants());
  return restaurants.find((r) => r.id === id);
};

export const loadMenu = async (id) => {
  const sample = SAMPLE_RESTAURANTS.find((r) => r.id === id);
  if (sample) return sampleMenu(sample);

  const menu = parseMenu(await fetchJson(MENU_URL + id));
  if (!menu) throw new Error("No menu in the response");
  return menu;
};
