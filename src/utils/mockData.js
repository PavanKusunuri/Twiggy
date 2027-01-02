// Mock data for the whole app. Every restaurant, dish and price is made up.
import { PHOTOS } from "./photos";

const restaurant = (id, name, photo, cuisines, rating, deliveryTime, area, costForTwo, offer = "", isVeg = false) => ({
  id: `sample-${id}`,
  name,
  image: PHOTOS[photo],
  cuisines,
  rating,
  deliveryTime,
  area,
  costForTwo,
  offer,
  isVeg,
});

export const RESTAURANTS = [
  restaurant(1, "Godavari Biryani House", "chicken-biryani", ["Biryani", "North Indian"], 4.4, 28, "Danavaipeta", 400, "50% OFF UPTO ₹100"),
  restaurant(2, "Crust & Co.", "farmhouse-pizza", ["Pizzas", "Beverages"], 4.1, 35, "T Nagar", 500, "₹125 OFF ABOVE ₹399"),
  restaurant(3, "Filter Kaapi Tiffins", "idli", ["South Indian", "Beverages"], 4.6, 22, "Innespeta", 200, "ITEMS AT ₹49", true),
  restaurant(4, "Burger Barn", "chicken-burger", ["Burgers", "Beverages"], 4.0, 30, "Morampudi", 350, "60% OFF UPTO ₹120"),
  restaurant(5, "Sweet Lagoon", "gulab-jamun", ["Sweets", "Desserts"], 4.7, 25, "Kambala Cheruvu", 250, "", true),
  restaurant(6, "Wok This Way", "hakka-noodles", ["Chinese", "Momos"], 3.8, 40, "Prakash Nagar", 350, "20% OFF UPTO ₹50"),
  restaurant(7, "Scoop Theory", "chocolate-sundae", ["Ice Cream", "Desserts"], 4.5, 18, "Danavaipeta", 200, "BUY 1 GET 1", true),
  restaurant(8, "Tandoor Tales", "butter-naan", ["North Indian", "Rolls"], 4.2, 33, "Aryapuram", 450),
  restaurant(9, "Green Leaf Meals", "andhra-meals", ["Andhra", "South Indian"], 3.9, 27, "Seethampeta", 300, "₹75 OFF ABOVE ₹249", true),
  restaurant(10, "Rolls on Wheels", "chicken-roll", ["Rolls", "Chinese"], 4.3, 24, "Innespeta", 250, "40% OFF UPTO ₹80"),
  restaurant(11, "Andhra Spice Kitchen", "gongura-chicken", ["Andhra", "Biryani"], 4.3, 32, "Morampudi", 400, "30% OFF UPTO ₹75"),
  restaurant(12, "Momo Junction", "veg-momos", ["Momos", "Chinese"], 4.1, 26, "T Nagar", 250),
  restaurant(13, "The Cake Cabin", "black-forest-cake", ["Cakes", "Desserts"], 4.5, 38, "Prakash Nagar", 450, "FREE DELIVERY", true),
  restaurant(14, "Dosa District", "masala-dosa", ["South Indian"], 4.2, 20, "Aryapuram", 150, "ITEMS AT ₹39", true),
  restaurant(15, "Charminar Dum Biryani", "mutton-biryani", ["Biryani"], 3.9, 42, "Seethampeta", 350, "60% OFF UPTO ₹120"),
  restaurant(16, "Patty Republic", "veg-burger", ["Burgers", "Rolls"], 4.4, 29, "Danavaipeta", 400),
  restaurant(17, "Punjabi Rasoi", "palak-paneer", ["North Indian"], 4.0, 36, "Kambala Cheruvu", 500, "₹100 OFF ABOVE ₹349"),
  restaurant(18, "Slice Street", "margherita", ["Pizzas", "Burgers"], 3.7, 45, "Innespeta", 300, "50% OFF UPTO ₹90"),
  restaurant(19, "Juice Garden", "cherry-limeade", ["Beverages", "Ice Cream"], 4.6, 17, "T Nagar", 150, "", true),
  restaurant(20, "Mithai Mahal", "coconut-ladoo", ["Sweets"], 4.8, 31, "Aryapuram", 300, "10% OFF", true),
];

const dish = (name, description, price, isVeg, photo) => ({
  name,
  description,
  price,
  isVeg,
  image: PHOTOS[photo],
});

const DISHES = {
  Andhra: [
    dish("Andhra Veg Meals", "Rice with pappu, curry, pickle, curd and podi.", 149, true, "andhra-meals"),
    dish("Gongura Chicken", "Chicken cooked with tangy sorrel leaves.", 279, false, "gongura-chicken"),
    dish("Vermicelli Upma", "Vermicelli tossed with peas and carrot.", 99, true, "upma"),
  ],
  Momos: [
    dish("Veg Steamed Momos (6 pcs)", "Dumplings filled with cabbage and carrot.", 99, true, "veg-momos"),
    dish("Chicken Fried Momos (6 pcs)", "Crisp chicken dumplings with chilli dip.", 139, false, "fried-momos"),
  ],
  Cakes: [
    dish("Black Forest Cake (500g)", "Chocolate sponge with cream and cherries.", 449, true, "black-forest-cake"),
    dish("Coffee Cake Slice", "A soft slice with a crunchy sesame top.", 89, true, "coffee-cake"),
  ],
  Biryani: [
    dish("Chicken Dum Biryani", "Basmati rice layered with spiced chicken and cooked on a slow flame.", 249, false, "chicken-biryani"),
    dish("Veg Dum Biryani", "Seasonal vegetables and saffron rice, served with raita.", 199, true, "veg-biryani"),
    dish("Mutton Biryani", "Fragrant rice with slow-cooked mutton.", 179, false, "mutton-biryani"),
  ],
  "North Indian": [
    dish("Palak Paneer", "Cottage cheese in a spiced spinach gravy.", 229, true, "palak-paneer"),
    dish("Butter Naan", "Soft tandoor bread brushed with butter.", 49, true, "butter-naan"),
    dish("Chicken Curry", "Home-style curry with onion and tomato.", 259, false, "chicken-curry"),
  ],
  "South Indian": [
    dish("Masala Dosa", "Crisp dosa filled with potato masala, with chutney and sambar.", 89, true, "masala-dosa"),
    dish("Idli (3 pcs)", "Steamed rice cakes with chutney and sambar.", 59, true, "idli"),
    dish("Medu Vada (3 pcs)", "Crunchy lentil fritters.", 69, true, "medu-vada"),
  ],
  Pizzas: [
    dish("Margherita", "Tomato, mozzarella and basil.", 199, true, "margherita"),
    dish("Farmhouse", "Olives, mushroom, capsicum and feta.", 299, true, "farmhouse-pizza"),
    dish("Pepper Chicken", "Peppery chicken chunks and onion.", 349, false, "chicken-pizza"),
  ],
  Burgers: [
    dish("Veg Crunch Burger", "Crisp vegetable patty with lettuce and mayo.", 119, true, "veg-burger"),
    dish("Crispy Chicken Burger", "Fried chicken fillet with spicy sauce.", 169, false, "chicken-burger"),
    dish("Classic Fries", "Crisp, salted potato fries.", 99, true, "fries"),
  ],
  Chinese: [
    dish("Veg Hakka Noodles", "Wok-tossed noodles with crunchy vegetables.", 159, true, "hakka-noodles"),
    dish("Chicken Fried Rice", "Wok-fried rice with chicken and spring onion.", 189, false, "fried-rice"),
    dish("Gobi Manchurian", "Cauliflower florets in a tangy sauce.", 149, true, "gobi-manchurian"),
  ],
  Rolls: [
    dish("Tofu Peanut Wrap", "Tofu and crunchy vegetables with peanut sauce.", 129, true, "tofu-wrap"),
    dish("Chicken Wrap", "Shredded chicken and onion in a soft wrap.", 149, false, "chicken-roll"),
  ],
  Sweets: [
    dish("Gulab Jamun (2 pcs)", "Warm milk dumplings in sugar syrup.", 60, true, "gulab-jamun"),
    dish("Coconut Ladoo (250g)", "Soft coconut sweets.", 280, true, "coconut-ladoo"),
  ],
  Desserts: [
    dish("Chocolate Brownie", "Fudgy brownie with chocolate sauce.", 119, true, "brownie"),
    dish("Rasmalai (2 pcs)", "Soft cheese patties in saffron milk.", 99, true, "rasmalai"),
  ],
  "Ice Cream": [
    dish("Salted Caramel Scoop", "Served with caramel popcorn.", 79, true, "caramel-scoop"),
    dish("Chocolate Sundae", "Two scoops, hot fudge and nuts.", 149, true, "chocolate-sundae"),
  ],
  Beverages: [
    dish("Filter Coffee", "Strong South Indian coffee.", 40, true, "coffee"),
    dish("Cherry Limeade", "Fresh lime with a cherry.", 70, true, "cherry-limeade"),
  ],
};

// The picture in each "What's on your mind?" circle.
export const CUISINE_PHOTOS = {
  "Biryani": PHOTOS["veg-biryani"],
  "North Indian": PHOTOS["chicken-curry"],
  "Pizzas": PHOTOS["chicken-pizza"],
  "Beverages": PHOTOS["coffee"],
  "South Indian": PHOTOS["medu-vada"],
  "Burgers": PHOTOS["veg-burger"],
  "Sweets": PHOTOS["gulab-jamun"],
  "Desserts": PHOTOS["brownie"],
  "Chinese": PHOTOS["fried-rice"],
  "Momos": PHOTOS["fried-momos"],
  "Ice Cream": PHOTOS["caramel-scoop"],
  "Andhra": PHOTOS["andhra-meals"],
  "Rolls": PHOTOS["chicken-roll"],
  "Cakes": PHOTOS["black-forest-cake"],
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
