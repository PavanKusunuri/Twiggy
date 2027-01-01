const CDN_URL = "https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto,";

export const LIST_URL =
  "https://www.swiggy.com/dapi/restaurants/list/v5?lat=17.0005383&lng=81.8040345&is-seo-homepage-enabled=true&page_type=DESKTOP_WEB_LISTING";
export const MENU_URL =
  "https://www.swiggy.com/dapi/menu/pl?page-type=REGULAR_MENU&complete-menu=true&lat=16.922464&lng=81.794091&restaurantId=";

export const CITY = "Rajahmundry";

export const imageUrl = (imageId, width) => `${CDN_URL}w_${width}/${imageId}`;

export const formatPrice = (amount) =>
  "₹" + amount.toLocaleString("en-IN", { maximumFractionDigits: 2 });
