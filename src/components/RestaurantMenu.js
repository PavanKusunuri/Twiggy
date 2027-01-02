import { useState, useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import DishItem from "./DishItem";
import Shimmer from "./Shimmer";
import { RatingStar, SearchIcon } from "./Icons";
import { loadMenu } from "../utils/api";
import { useCart } from "../utils/CartContext";
import { CITY, formatPrice } from "../utils/constants";

const RestaurantHeader = ({ restaurant }) => (
  <>
    <p className="breadcrumbs">
      <Link to="/">Home</Link> / {CITY} / <span>{restaurant.name}</span>
    </p>
    <h1>{restaurant.name}</h1>

    <div className="info-panel">
      <div className="info-card">
        <p className="info-line">
          <RatingStar />
          {restaurant.rating || "New"}
          {restaurant.costForTwo && (
            <span>• {formatPrice(restaurant.costForTwo)} for two</span>
          )}
        </p>
        <p className="cuisines">{restaurant.cuisines.join(", ")}</p>
        <p className="info-muted">
          {[
            restaurant.area,
            restaurant.deliveryTime && `${restaurant.deliveryTime} mins`,
          ]
            .filter(Boolean)
            .join(" • ")}
        </p>
      </div>
    </div>
  </>
);

const MenuPage = ({ resId }) => {
  const [menu, setMenu] = useState(null);
  const [notFound, setNotFound] = useState(false);
  const [query, setQuery] = useState("");
  const [vegOnly, setVegOnly] = useState(false);
  const { count, total } = useCart();

  useEffect(() => {
    let current = true;
    loadMenu(resId)
      .then((result) => current && setMenu(result))
      .catch(() => current && setNotFound(true));
    return () => {
      current = false;
    };
  }, [resId]);

  if (notFound) {
    return (
      <div className="container empty">
        <h2>Restaurant not found</h2>
        <Link to="/" className="primary-btn">
          See restaurants near you
        </Link>
      </div>
    );
  }

  if (!menu) return <Shimmer type="menu" />;

  const { restaurant, categories } = menu;
  const search = query.trim().toLowerCase();
  const visible = categories
    .map((category) => ({
      ...category,
      items: category.items.filter(
        (dish) =>
          (!vegOnly || dish.isVeg) && dish.name.toLowerCase().includes(search)
      ),
    }))
    .filter((category) => category.items.length);

  return (
    <div className="container narrow menu">
      <RestaurantHeader restaurant={restaurant} />

      <form
        className="search-bar"
        role="search"
        onSubmit={(e) => e.preventDefault()}
      >
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search for dishes"
          aria-label="Search for dishes"
        />
        <SearchIcon />
      </form>

      <div className="filters">
        <button
          type="button"
          className="chip"
          aria-pressed={vegOnly}
          onClick={() => setVegOnly(!vegOnly)}
        >
          Veg only
          {vegOnly && <span aria-hidden="true">✕</span>}
        </button>
      </div>

      {visible.length === 0 && (
        <div className="empty">
          <h3>No dishes match</h3>
        </div>
      )}

      {visible.map((category) => (
        <details key={category.title} className="menu-category" open>
          <summary>
            {category.title} ({category.items.length})
          </summary>
          <ul>
            {category.items.map((dish) => (
              <DishItem key={dish.id} dish={dish} restaurant={restaurant} />
            ))}
          </ul>
        </details>
      ))}

      {count > 0 && (
        <Link to="/cart" className="cart-bar">
          <span>
            {count} {count === 1 ? "item" : "items"} | {formatPrice(total)}
          </span>
          <span>VIEW CART →</span>
        </Link>
      )}
    </div>
  );
};

// The key resets the page's state when moving between restaurants.
const RestaurantMenu = () => {
  const { resId } = useParams();
  return <MenuPage key={resId} resId={resId} />;
};

export default RestaurantMenu;
