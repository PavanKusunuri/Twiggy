export const CITY = "Rajahmundry";

export const formatPrice = (amount) =>
  "₹" + amount.toLocaleString("en-IN", { maximumFractionDigits: 2 });
