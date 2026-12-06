export const SHOP = {
  name: "Rajdhani Restaurant",
  tagline: "Hotel & Restaurant",
  whatsapp: "917001763774", // country code + number, no + or spaces
  phone: "+91 7001763774",
  email: "info@rajdhani.example",
  address: "Natanhat Bypass Road, Purba Bardhaman",
  hours: "Every day, 10:00 AM – 11:00 PM",
  mapEmbed: "", // paste a Google Maps "embed" src URL here
};

// Put image URLs or /public paths here.
// Empty ones show a coloured placeholder.
export const IMG = {
  heroFood: "/images/restaurant.png",
  hero: "/images/rajdhani-desktop.jpeg",
  mobileHero: "/images/rajdhani-mobile.jpeg",
  featuredBg: "/images/featured-bg.jpg",
  about: "/images/about.png",
  gallery: [
    { src: "https://i.pinimg.com/736x/5b/6e/17/5b6e179cec24a1224ec2728f87572217.jpg", type: "Food", label: "Chef's platter" },
    { src: "https://i.pinimg.com/236x/08/d2/2d/08d22da551925032e34531e6b64c699a.jpg", type: "Space", label: "Dining area" },
    { src: "https://i.pinimg.com/736x/94/db/be/94dbbe02b3af2145ee951faccb610ab8.jpg", type: "Food", label: "Tandoor" },
    { src: "https://i.pinimg.com/1200x/06/f3/bd/06f3bdb3cd0b9a2cc6a990cb6cabea40.jpg", type: "Space", label: "Dining room" },
    { src: "https://i.pinimg.com/736x/6e/bc/f3/6ebcf3db6b7fbf3f5098f9aaca97b368.jpg", type: "Food", label: "Dessert plate" },
  ],
};

// Sample items and prices: replace with your real menu
export const FOOD_MENU = {
  Starters: [
    { name: "Paneer Tikka", img: "https://i.pinimg.com/736x/12/08/85/12088528e6809425bbb1d8f5af89e4c7.jpg", desc: "Char-grilled, mint chutney", price: 260 },
    { name: "Chicken Kebab", img: "https://i.pinimg.com/736x/ea/5a/62/ea5a629f9207c9ccba19e55602df2a3e.jpg", desc: "Six pieces", price: 320 },
    { name: "Crispy Corn", img: "https://i.pinimg.com/736x/06/fb/8a/06fb8a9a8afd28173ccb63f2cc119165.jpg", desc: "Pepper and spring onion", price: 210 },
  ],
  "Main Course": [
    { name: "Butter Chicken", img: "https://i.pinimg.com/736x/22/26/0a/22260acab33ad32c1073fb10f751a4e3.jpg", desc: "Creamy tomato gravy", price: 380 },
    { name: "Veg Biryani", img: "https://i.pinimg.com/1200x/d9/68/72/d9687291cdf24450284204493887f476.jpg", desc: "Served with raita", price: 280 },
    { name: "Dal Makhani", img: "https://i.pinimg.com/736x/45/82/ef/4582efa8d45bd5e82fc80ee616c62cfd.jpg", desc: "Slow cooked overnight", price: 240 },
  ],
  Drinks: [
    { name: "Cold Coffee", img: "https://i.pinimg.com/736x/b5/5c/06/b55c06b03724413fb48baac017f4ac0d.jpg", desc: "With ice cream", price: 150 },
    { name: "Fresh Lime Soda", img: "https://i.pinimg.com/736x/50/34/58/5034581d1baf77f4f664cc2da35cb1be.jpg", desc: "Sweet or salted", price: 90 },
  ],
};

export const FEATURED = [
  { ...FOOD_MENU["Main Course"][0], side: "food" },
  { ...FOOD_MENU.Starters[0], side: "food" },
  { ...FOOD_MENU.Drinks[0], side: "food" },
  { ...FOOD_MENU["Main Course"][1], side: "food" },
];

// Placeholders: replace with real customer reviews before going live
export const TESTIMONIALS = [
  { text: "Great experience and excellent service.", name: "Rohit Sharma", about: "Family dinner" },
  { text: "Amazing food and great atmosphere!", name: "Priya Patel", about: "Family dinner" },
  { text: "Highly recommended for any special occasion.", name: "Amit Kumar", about: "Party booking" },
];

export const THEME = {
  food: { bg: "bg-[url('https://i.pinimg.com/736x/dc/f5/78/dcf57802a7e656eae418bdc2d8a809ed.jpg')]", text: "text-[#1f4438]", soft: "bg-[#e3eee6]", label: "The Menu" },
};

export const NAV = [
  ["/", "Home"],
  ["/restaurant", "Restaurant"],
  ["/about", "About"],
  ["/gallery", "Gallery"],
  ["/contact", "Contact"],
];
