import { useState, useEffect } from "react";
import Carousel from "./Carousel";
import FoodImage from "./FoodImage";
import RestaurantCard from "./RestaurantCard";
import Shimmer from "./Shimmer";
import { SearchIcon } from "./Icons";
import { getCachedRestaurants, loadRestaurants } from "../utils/api";
import { CITY } from "../utils/constants";
import { SAMPLE_RESTAURANTS } from "../utils/sampleData";

const FILTERS = [
  { key: "fast", label: "Fast Delivery", test: (r) => r.deliveryTime <= 30 },
  { key: "rated", label: "Ratings 4.0+", test: (r) => r.rating >= 4 },
  { key: "veg", label: "Pure Veg", test: (r) => r.isVeg },
  { key: "offers", label: "Offers", test: (r) => r.offer },
  {
    key: "budget",
    label: "₹300 or less",
    test: (r) => r.costForTwo !== null && r.costForTwo <= 300,
  },
];

const SORTS = {
  relevance: { label: "Relevance" },
  time: {
    label: "Delivery time",
    compare: (a, b) => a.deliveryTime - b.deliveryTime,
  },
  rating: { label: "Rating", compare: (a, b) => b.rating - a.rating },
  costLow: {
    label: "Cost: low to high",
    compare: (a, b) => a.costForTwo - b.costForTwo,
  },
  costHigh: {
    label: "Cost: high to low",
    compare: (a, b) => b.costForTwo - a.costForTwo,
  },
};

const Body = () => {
  const [data, setData] = useState(getCachedRestaurants);
  const [query, setQuery] = useState("");
  const [cuisine, setCuisine] = useState("");
  const [activeFilters, setActiveFilters] = useState([]);
  const [sort, setSort] = useState("relevance");

  const load = () => {
    setData(null);
    loadRestaurants().then(setData);
  };

  useEffect(() => {
    if (!data) load();
  }, []);

  if (!data) return <Shimmer />;

  const { restaurants, isSample } = data;

  // One circle per cuisine, pictured by the first restaurant that serves it.
  const categories = new Map();
  restaurants.forEach((r) =>
    r.cuisines.forEach((c) => categories.has(c) || categories.set(c, r))
  );

  const topRated = [...restaurants].sort(SORTS.rating.compare).slice(0, 8);

  // Live data doesn't always carry offers and the like, so only show the
  // filters that match something.
  const filters = FILTERS.filter((f) => restaurants.some(f.test));

  const search = query.trim().toLowerCase();
  const visible = restaurants.filter(
    (r) =>
      (!search ||
        [r.name, ...r.cuisines].some((text) =>
          text.toLowerCase().includes(search)
        )) &&
      (!cuisine || r.cuisines.includes(cuisine)) &&
      FILTERS.every((f) => !activeFilters.includes(f.key) || f.test(r))
  );
  if (SORTS[sort].compare) visible.sort(SORTS[sort].compare);

  const toggleFilter = (key) =>
    setActiveFilters((keys) =>
      keys.includes(key) ? keys.filter((k) => k !== key) : [...keys, key]
    );

  const clearAll = () => {
    setQuery("");
    setCuisine("");
    setActiveFilters([]);
  };

  return (
    <div className="container home">
      {isSample && (
        <div className="notice" role="status">
          <span>
            Showing sample restaurants, because live data couldn't be loaded.
          </span>
          <button type="button" onClick={load}>
            Retry
          </button>
        </div>
      )}

      <form
        className="search-bar"
        role="search"
        onSubmit={(e) => e.preventDefault()}
      >
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search for restaurants or cuisines"
          aria-label="Search for restaurants or cuisines"
        />
        <SearchIcon />
      </form>

      <Carousel title="What's on your mind?">
        {[...categories].map(([name, r]) => (
          <button
            type="button"
            key={name}
            className="category"
            aria-pressed={cuisine === name}
            onClick={() => setCuisine(cuisine === name ? "" : name)}
          >
            <span className="category-image">
              <FoodImage
                imageId={r.imageId}
                emoji={r.emoji}
                name={name}
                width={288}
              />
            </span>
            {name}
          </button>
        ))}
      </Carousel>

      <Carousel title={`Top rated restaurants in ${CITY}`}>
        {topRated.map((r) => (
          <RestaurantCard key={r.id} restaurant={r} />
        ))}
      </Carousel>

      <section>
        <h2>Restaurants with online food delivery in {CITY}</h2>
        <div className="filters">
          <select
            className="chip"
            value={sort}
            onChange={(e) => setSort(e.target.value)}
            aria-label="Sort by"
          >
            {Object.entries(SORTS).map(([key, { label }]) => (
              <option key={key} value={key}>
                Sort: {label}
              </option>
            ))}
          </select>
          {filters.map(({ key, label }) => (
            <button
              type="button"
              key={key}
              className="chip"
              aria-pressed={activeFilters.includes(key)}
              onClick={() => toggleFilter(key)}
            >
              {label}
              {activeFilters.includes(key) && <span aria-hidden="true">✕</span>}
            </button>
          ))}
        </div>

        {visible.length === 0 ? (
          <div className="empty">
            <h3>No restaurants match</h3>
            <p>Try a different search or remove a filter.</p>
            <button type="button" className="primary-btn" onClick={clearAll}>
              Clear all
            </button>
          </div>
        ) : (
          <div className="grid">
            {visible.map((r) => (
              <RestaurantCard key={r.id} restaurant={r} />
            ))}
          </div>
        )}
      </section>

      {!isSample && (
        <Carousel
          title="Demo restaurants: try the menu and cart"
          note="These are made up for this project. Swiggy doesn't let other apps load real menus."
        >
          {SAMPLE_RESTAURANTS.map((r) => (
            <RestaurantCard key={r.id} restaurant={r} />
          ))}
        </Carousel>
      )}
    </div>
  );
};

export default Body;
