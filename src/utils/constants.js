const CDN_URL = "https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto,";

// Browsers can't read Swiggy directly, so the list comes through proxy/.
export const LIST_URL = "https://twiggy-proxy.vercel.app/api/restaurants";
export const MENU_URL =
  "https://www.swiggy.com/dapi/menu/pl?page-type=REGULAR_MENU&complete-menu=true&lat=16.922464&lng=81.794091&restaurantId=";

export const CITY = "Rajahmundry";

export const imageUrl = (imageId, width) => `${CDN_URL}w_${width}/${imageId}`;

export const formatPrice = (amount) =>
  "₹" + amount.toLocaleString("en-IN", { maximumFractionDigits: 2 });
