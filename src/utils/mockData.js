// Mock data for the whole app. Every restaurant, dish and price is made up.

const restaurant = (id, name, emoji, cuisines, rating, deliveryTime, area, costForTwo, offer = "", isVeg = false) => ({
  id: `sample-${id}`,
  name,
  emoji,
  cuisines,
  rating,
  deliveryTime,
  area,
  costForTwo,
  offer,
  isVeg,
});

export const RESTAURANTS = [
  restaurant(1, "Godavari Biryani House", "🍛", ["Biryani", "North Indian"], 4.4, 28, "Danavaipeta", 400, "50% OFF UPTO ₹100"),
  restaurant(2, "Crust & Co.", "🍕", ["Pizzas", "Beverages"], 4.1, 35, "T Nagar", 500, "₹125 OFF ABOVE ₹399"),
  restaurant(3, "Filter Kaapi Tiffins", "🥞", ["South Indian", "Beverages"], 4.6, 22, "Innespeta", 200, "ITEMS AT ₹49", true),
  restaurant(4, "Burger Barn", "🍔", ["Burgers", "Beverages"], 4.0, 30, "Morampudi", 350, "60% OFF UPTO ₹120"),
  restaurant(5, "Sweet Lagoon", "🍮", ["Sweets", "Desserts"], 4.7, 25, "Kambala Cheruvu", 250, "", true),
  restaurant(6, "Wok This Way", "🍜", ["Chinese", "Momos"], 3.8, 40, "Prakash Nagar", 350, "20% OFF UPTO ₹50"),
  restaurant(7, "Scoop Theory", "🍨", ["Ice Cream", "Desserts"], 4.5, 18, "Danavaipeta", 200, "BUY 1 GET 1", true),
  restaurant(8, "Tandoor Tales", "🍗", ["North Indian", "Rolls"], 4.2, 33, "Aryapuram", 450),
  restaurant(9, "Green Leaf Meals", "🥗", ["Andhra", "South Indian"], 3.9, 27, "Seethampeta", 300, "₹75 OFF ABOVE ₹249", true),
  restaurant(10, "Rolls on Wheels", "🌯", ["Rolls", "Chinese"], 4.3, 24, "Innespeta", 250, "40% OFF UPTO ₹80"),
  restaurant(11, "Andhra Spice Kitchen", "🌶️", ["Andhra", "Biryani"], 4.3, 32, "Morampudi", 400, "30% OFF UPTO ₹75"),
  restaurant(12, "Momo Junction", "🥟", ["Momos", "Chinese"], 4.1, 26, "T Nagar", 250),
  restaurant(13, "The Cake Cabin", "🎂", ["Cakes", "Desserts"], 4.5, 38, "Prakash Nagar", 450, "FREE DELIVERY", true),
  restaurant(14, "Dosa District", "🥞", ["South Indian"], 4.2, 20, "Aryapuram", 150, "ITEMS AT ₹39", true),
  restaurant(15, "Charminar Dum Biryani", "🍛", ["Biryani"], 3.9, 42, "Seethampeta", 350, "60% OFF UPTO ₹120"),
  restaurant(16, "Patty Republic", "🍔", ["Burgers", "Rolls"], 4.4, 29, "Danavaipeta", 400),
  restaurant(17, "Punjabi Rasoi", "🍲", ["North Indian"], 4.0, 36, "Kambala Cheruvu", 500, "₹100 OFF ABOVE ₹349"),
  restaurant(18, "Slice Street", "🍕", ["Pizzas", "Burgers"], 3.7, 45, "Innespeta", 300, "50% OFF UPTO ₹90"),
  restaurant(19, "Juice Garden", "🥤", ["Beverages", "Ice Cream"], 4.6, 17, "T Nagar", 150, "", true),
  restaurant(20, "Mithai Mahal", "🍬", ["Sweets"], 4.8, 31, "Aryapuram", 300, "10% OFF", true),
];

const dish = (name, description, price, isVeg, emoji) => ({
  name,
  description,
  price,
  isVeg,
  emoji,
});

const DISHES = {
  Andhra: [
    dish("Andhra Veg Meals", "Rice with pappu, curry, pickle, curd and podi.", 149, true, "🍱"),
    dish("Gongura Chicken", "Chicken cooked with tangy sorrel leaves.", 279, false, "🍗"),
    dish("Pesarattu Upma", "Green gram crepe folded over upma.", 99, true, "🫓"),
  ],
  Momos: [
    dish("Veg Steamed Momos (6 pcs)", "Dumplings filled with cabbage and carrot.", 99, true, "🥟"),
    dish("Chicken Fried Momos (6 pcs)", "Crisp chicken dumplings with chilli dip.", 139, false, "🥟"),
  ],
  Cakes: [
    dish("Black Forest Cake (500g)", "Chocolate sponge with cream and cherries.", 449, true, "🎂"),
    dish("Butterscotch Pastry", "A single slice with crunchy praline.", 89, true, "🍰"),
  ],
  Biryani: [
    dish("Chicken Dum Biryani", "Basmati rice layered with spiced chicken and cooked on a slow flame.", 249, false, "🍛"),
    dish("Veg Dum Biryani", "Seasonal vegetables and saffron rice, served with raita.", 199, true, "🍛"),
    dish("Egg Biryani", "Fragrant rice with two masala-tossed eggs.", 179, false, "🥚"),
  ],
  "North Indian": [
    dish("Paneer Butter Masala", "Cottage cheese in a creamy tomato gravy.", 229, true, "🍲"),
    dish("Butter Naan", "Soft tandoor bread brushed with butter.", 49, true, "🫓"),
    dish("Chicken Curry", "Home-style curry with onion and tomato.", 259, false, "🍗"),
  ],
  "South Indian": [
    dish("Masala Dosa", "Crisp dosa filled with potato masala, with chutney and sambar.", 89, true, "🥞"),
    dish("Idli (4 pcs)", "Steamed rice cakes with chutney and sambar.", 59, true, "🍥"),
    dish("Medu Vada (3 pcs)", "Crunchy lentil fritters.", 69, true, "🍩"),
  ],
  Pizzas: [
    dish("Margherita", "Tomato, mozzarella and basil.", 199, true, "🍕"),
    dish("Farmhouse", "Onion, capsicum, tomato and mushroom.", 299, true, "🍕"),
    dish("Pepper Chicken", "Peppery chicken chunks and onion.", 349, false, "🍕"),
  ],
  Burgers: [
    dish("Veg Crunch Burger", "Crisp vegetable patty with lettuce and mayo.", 119, true, "🍔"),
    dish("Crispy Chicken Burger", "Fried chicken fillet with spicy sauce.", 169, false, "🍔"),
    dish("Peri Peri Fries", "Fries tossed in peri peri seasoning.", 99, true, "🍟"),
  ],
  Chinese: [
    dish("Veg Hakka Noodles", "Wok-tossed noodles with crunchy vegetables.", 159, true, "🍜"),
    dish("Chicken Fried Rice", "Wok-fried rice with chicken and spring onion.", 189, false, "🍚"),
    dish("Gobi Manchurian", "Cauliflower florets in a tangy sauce.", 149, true, "🥦"),
  ],
  Rolls: [
    dish("Paneer Tikka Roll", "Grilled paneer wrapped in a flaky paratha.", 129, true, "🌯"),
    dish("Chicken Kathi Roll", "Chicken tikka, onion and mint chutney.", 149, false, "🌯"),
  ],
  Sweets: [
    dish("Gulab Jamun (2 pcs)", "Warm milk dumplings in sugar syrup.", 60, true, "🍡"),
    dish("Kaju Katli (250g)", "Classic cashew fudge.", 280, true, "🍬"),
  ],
  Desserts: [
    dish("Chocolate Brownie", "Fudgy brownie with chocolate sauce.", 119, true, "🍫"),
    dish("Rasmalai (2 pcs)", "Soft cheese patties in saffron milk.", 99, true, "🍮"),
  ],
  "Ice Cream": [
    dish("Mango Scoop", "Made with ripe mango pulp.", 79, true, "🍨"),
    dish("Chocolate Sundae", "Two scoops, hot fudge and nuts.", 149, true, "🍨"),
  ],
  Beverages: [
    dish("Filter Coffee", "Strong South Indian coffee.", 40, true, "☕"),
    dish("Fresh Lime Soda", "Sweet, salted or both.", 70, true, "🥤"),
  ],
};

export const mockMenu = (restaurantInfo) => ({
  restaurant: restaurantInfo,
  categories: restaurantInfo.cuisines.map((title) => ({
    title,
    items: DISHES[title]
      .filter((d) => !restaurantInfo.isVeg || d.isVeg)
      .map((d) => ({ ...d, id: `${restaurantInfo.id}-${d.name}` })),
  })),
});
