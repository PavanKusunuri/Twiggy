import { RESTAURANTS, mockMenu } from "./mockData";

// A stand-in for a server. The functions are async so that a real API could
// replace the mock data without changing the pages that call them.

export const loadRestaurants = async () => RESTAURANTS;

export const loadMenu = async (id) => {
  const restaurant = RESTAURANTS.find((r) => r.id === id);
  if (!restaurant) throw new Error(`No restaurant with id ${id}`);
  return mockMenu(restaurant);
};
