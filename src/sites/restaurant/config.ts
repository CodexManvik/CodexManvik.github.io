import { photo, type Hours, type Img, type SiteBase } from "../shared/util.ts";

/* SAFFRON & SMOKE: everything a client would change is in this file. See docs/TEMPLATES.md. */

export interface Dish {
  id: string;
  name: string;
  hindi?: string;
  line: string;
  price: number;
  diet: "veg" | "nonveg";
  cat: string;
  /** 0 is not spicy, 3 is hot. */
  heat: 0 | 1 | 2 | 3;
  /** Let the guest choose the heat when ordering. */
  askHeat?: boolean;
  jain?: boolean;
  glutenFree?: boolean;
  serves: string;
  contains: string;
  more: string;
  image?: Img;
}

export const site = {
  demo: true,
  /** Where bookings are posted once demo is false. See "Connect a backend" in docs/TEMPLATES.md. */
  endpoint: "",
  id: "restaurant",
  name: "Saffron & Smoke",
  /** Leave logo empty to use the built-in wordmark. Or set it to an image path, such as "img/logo.svg". */
  logo: "",
  meta: {
    title: "Saffron & Smoke, Mehrauli, New Delhi (demo website)",
    description: "A demo website for a fictional Indian restaurant, with a digital menu, online ordering and table reservations.",
    themeColor: "#120907",
  },
  colors: { night: "#120907", burgundy: "#4a1020", wine: "#360a17", cream: "#f5ead7", paper: "#fbf5e9", brass: "#d0a24c", clay: "#8f2f22", ink: "#2a1410" },
  contact: {
    phone: "+91 11 0000 0000",
    whatsapp: "910000000000",
    email: "table@saffronandsmoke.example",
    address: ["Haveli 9, Kalka Das Marg", "Mehrauli, New Delhi 110030"],
    note: "Valet at the gate from 7 pm. Ten minutes on foot from the metro.",
    mapUrl: "https://maps.google.com/?q=Mehrauli+New+Delhi",
  },
  social: [
    { name: "Instagram", url: "https://instagram.com/" },
    { name: "Zomato", url: "https://zomato.com/" },
  ],
  hours: [[["12:30", "15:30"], ["19:00", "23:30"]], null, [["12:30", "15:30"], ["19:00", "23:00"]], [["12:30", "15:30"], ["19:00", "23:00"]], [["12:30", "15:30"], ["19:00", "23:00"]], [["12:30", "15:30"], ["19:00", "23:30"]], [["12:30", "15:30"], ["19:00", "23:30"]]] as Hours,
  hero: {
    title: ["Saffron", "& Smoke"],
    hindi: "धीमी आँच, गहरा स्वाद",
    text: "North Indian cooking over charcoal and patience. The dal takes sixteen hours. The kebabs take six minutes.",
    image: photo("flame", "A cook tossing a pan with flames rising high above it", 1300, 1950, "50% 60%"),
  },
  signatures: {
    title: "Four dishes we would order ourselves",
    picks: [
      { dish: "dal", note: "Black lentils go on at six in the evening and come off at ten the next morning. No shortcuts, a lot of stirring." },
      { dish: "tandoori-machhli", note: "Marinated twice, first in lime and salt, then in hung curd and Kashmiri chilli. It meets the fire for six minutes." },
      { dish: "rogan-josh", note: "Lamb on the bone, cooked in its own fat with fennel and dried ginger. No tomato and no onion, as in Kashmir." },
      { dish: "phirni", note: "Ground rice, milk and saffron, set in clay cups that drink up the extra water." },
    ],
  },
  cats: [
    { id: "coal", name: "From the coals", hindi: "अंगारों से" },
    { id: "curry", name: "Slow pots", hindi: "धीमी हांडी" },
    { id: "rice", name: "Biryani", hindi: "बिरयानी" },
    { id: "bread", name: "Breads", hindi: "रोटियाँ" },
    { id: "sweet", name: "Sweets", hindi: "मीठा" },
    { id: "drink", name: "Drinks", hindi: "पेय" },
  ],
  dishes: [
    { id: "paneer-tikka", name: "Paneer tikka", hindi: "पनीर टिक्का", line: "Thick-cut paneer, mustard oil, carom, charred peppers", price: 445, diet: "veg", cat: "coal", heat: 1, askHeat: true, glutenFree: true, serves: "2 as a starter", contains: "Milk, mustard", more: "We make the paneer each morning, so it stays soft over the fire. Comes with mint chutney.", image: photo("paneer-tikka", "Paneer tikka on a hot iron plate", 1100, 628) },
    { id: "malai-tikka", name: "Murgh tikka", hindi: "मुर्ग़ टिक्का", line: "Chicken thigh, hung curd, roasted cumin, smoked butter", price: 525, diet: "nonveg", cat: "coal", heat: 2, askHeat: true, glutenFree: true, serves: "2 as a starter", contains: "Milk", more: "Thigh and never breast, because it forgives the fire. Comes with three chutneys.", image: photo("malai-tikka", "Chicken tikka on a green plate with chutneys and naan", 1000, 1000) },
    { id: "tandoori-machhli", name: "Tandoori machhli", hindi: "तंदूरी मछली", line: "River fish, Kashmiri chilli, lime, ajwain", price: 645, diet: "nonveg", cat: "coal", heat: 2, askHeat: true, glutenFree: true, serves: "2 as a starter", contains: "Fish, milk", more: "Marinated twice and cooked for six minutes. Eat it first, while the edges are still crisp.", image: photo("tandoori", "Red tandoori fish with onion and lemon in a dark dish", 1200, 800) },
    { id: "seekh", name: "Seekh kebab", hindi: "सीख़ कबाब", line: "Hand-chopped lamb, green chilli, mace, coal smoke", price: 595, diet: "nonveg", cat: "coal", heat: 2, glutenFree: true, serves: "2 as a starter", contains: "No common allergens", more: "Chopped by knife and not minced, so it has a bite. Four pieces.", image: photo("seekh", "Seekh kebabs on a wooden board surrounded by spices", 1000, 1415, "50% 70%") },
    { id: "bhutta", name: "Bhutte ki seekh", hindi: "भुट्टे की सीख़", line: "Sweetcorn, potato, ginger, black salt", price: 395, diet: "veg", cat: "coal", heat: 1, glutenFree: true, serves: "2 as a starter", contains: "Milk", more: "Our vegetarian answer to the seekh. Four pieces, with tamarind chutney." },
    { id: "dal", name: "Dal of sixteen hours", hindi: "दाल", line: "Black lentils, white butter, tomato, overnight coals", price: 425, diet: "veg", cat: "curry", heat: 1, glutenFree: true, serves: "2 to 3", contains: "Milk", more: "It goes on at six in the evening and comes off the next morning. If you order one thing, order this.", image: photo("dal", "Dal makhani with a swirl of cream in a black pan", 900, 1350, "50% 60%") },
    { id: "murgh-makhani", name: "Murgh makhani", hindi: "मुर्ग़ मक्खनी", line: "Smoked chicken, tomato, butter, dried fenugreek", price: 565, diet: "nonveg", cat: "curry", heat: 1, askHeat: true, glutenFree: true, serves: "2", contains: "Milk, cashew", more: "Yes, butter chicken. The chicken goes through the tandoor first, which is the whole point.", image: photo("murgh-makhani", "Butter chicken in a black pan with cream and coriander", 1300, 867) },
    { id: "rogan-josh", name: "Rogan josh", hindi: "रोग़न जोश", line: "Lamb on the bone, fennel, dried ginger, ratan jot", price: 695, diet: "nonveg", cat: "curry", heat: 2, glutenFree: true, serves: "2", contains: "Milk", more: "The Kashmiri Pandit way, without onion or garlic. Served with saffron rice on the side.", image: photo("rogan-josh", "Rogan josh in a copper bowl with rice and rotis", 1200, 800) },
    { id: "paneer-makhani", name: "Paneer makhani", hindi: "पनीर मक्खनी", line: "Fresh paneer, tomato, cream, a little honey", price: 485, diet: "veg", cat: "curry", heat: 1, askHeat: true, jain: true, glutenFree: true, serves: "2", contains: "Milk, cashew", more: "Ask for the Jain version and we leave out the onion and garlic.", image: photo("paneer-makhani", "Paneer makhani in a small copper pan", 1000, 1500, "50% 75%") },
    { id: "palak-paneer", name: "Palak paneer", hindi: "पालक पनीर", line: "Spinach, seared paneer, burnt garlic", price: 445, diet: "veg", cat: "curry", heat: 1, askHeat: true, jain: true, glutenFree: true, serves: "2", contains: "Milk", more: "The spinach is cooked for under four minutes, which is why it is still green.", image: photo("palak-paneer", "Palak paneer in a white bowl on dark slate", 1100, 732) },
    { id: "dal-tadka", name: "Dal tadka", hindi: "दाल तड़का", line: "Yellow lentils, ghee, cumin, whole red chilli", price: 325, diet: "veg", cat: "curry", heat: 2, askHeat: true, jain: true, glutenFree: true, serves: "2", contains: "Milk", more: "The one you ate at home, with more ghee than your mother would admit to.", image: photo("dal-tadka", "Yellow dal with red chillies in a steel pan", 1000, 1000) },
    { id: "prawn", name: "Jhinga malai", hindi: "झींगा मलाई", line: "Tiger prawns, coconut milk, curry leaf, green cardamom", price: 795, diet: "nonveg", cat: "curry", heat: 1, glutenFree: true, serves: "2", contains: "Shellfish, coconut", more: "Bengal by way of our kitchen. Six large prawns.", image: photo("prawn", "Prawns in a pale coconut curry topped with herbs", 1000, 1333) },
    { id: "fish", name: "Coastal fish curry", hindi: "मछली करी", line: "Seer fish, kokum, coconut, roasted chilli", price: 685, diet: "nonveg", cat: "curry", heat: 3, glutenFree: true, serves: "2", contains: "Fish, coconut", more: "The hottest thing on the menu. We mean it kindly.", image: photo("fish", "Fish curry in a bowl on a black table", 900, 1200) },
    { id: "dum-biryani", name: "Lamb dum biryani", hindi: "दम बिरयानी", line: "Aged basmati, lamb shank, saffron, sealed with dough", price: 645, diet: "nonveg", cat: "rice", heat: 2, serves: "2", contains: "Milk, wheat", more: "The pot is sealed with dough and opened when it reaches you. Comes with raita and salan.", image: photo("dum-biryani", "Biryani on a large plate with raita behind it", 1000, 1500, "50% 65%") },
    { id: "murgh-biryani", name: "Murgh biryani", hindi: "मुर्ग़ बिरयानी", line: "Chicken leg, fried onion, mint, rose water", price: 545, diet: "nonveg", cat: "rice", heat: 2, glutenFree: true, serves: "2", contains: "Milk", more: "A whole leg per portion. Comes with raita.", image: photo("murgh-biryani", "Chicken biryani in a white bowl", 1200, 784) },
    { id: "sabz-biryani", name: "Sabz biryani", hindi: "सब्ज़ बिरयानी", line: "Seasonal vegetables, saffron, mint, clay pot", price: 445, diet: "veg", cat: "rice", heat: 1, askHeat: true, jain: true, glutenFree: true, serves: "2", contains: "Milk", more: "Cooked in the clay pot it arrives in. Keep the pot.", image: photo("sabz-biryani", "Vegetable biryani in a clay pot with raita", 1200, 800) },
    { id: "naan", name: "Garlic naan", hindi: "नान", line: "Burnt garlic, coriander, white butter", price: 115, diet: "veg", cat: "bread", heat: 0, serves: "1", contains: "Wheat, milk", more: "Best in the first five minutes. We bake it last, before your order leaves.", image: photo("naan", "Garlic naan in a basket", 1100, 734) },
    { id: "roti", name: "Tandoori roti", hindi: "तंदूरी रोटी", line: "Stone-ground wheat, nothing else", price: 55, diet: "veg", cat: "bread", heat: 0, jain: true, serves: "1", contains: "Wheat", more: "Without butter unless you ask. Tell us in the note when you check out.", image: photo("roti", "Breads fresh from the tandoor on a wooden peel", 1100, 736) },
    { id: "warqi", name: "Warqi paratha", hindi: "वरक़ी पराठा", line: "Forty thin layers, ghee, a pinch of sugar", price: 135, diet: "veg", cat: "bread", heat: 0, jain: true, serves: "1 to 2", contains: "Wheat, milk", more: "Pull it apart with your hands. A fork ruins it." },
    { id: "phirni", name: "Saffron phirni", hindi: "फिरनी", line: "Ground rice, milk, saffron, clay cup", price: 225, diet: "veg", cat: "sweet", heat: 0, jain: true, glutenFree: true, serves: "1", contains: "Milk, pistachio", more: "Set overnight in unglazed clay, so it tastes faintly of rain.", image: photo("phirni", "Two clay cups of phirni topped with saffron", 1100, 697) },
    { id: "jamun", name: "Gulab jamun", hindi: "गुलाब जामुन", line: "Warm, two pieces, rose and green cardamom", price: 195, diet: "veg", cat: "sweet", heat: 0, serves: "1", contains: "Milk, wheat", more: "Fried in ghee, soaked for four hours and served warm." },
    { id: "lassi", name: "Kesar lassi", hindi: "केसर लस्सी", line: "Churned curd, saffron, not too sweet", price: 185, diet: "veg", cat: "drink", heat: 0, jain: true, glutenFree: true, serves: "1", contains: "Milk", more: "Thick enough to need a spoon at the end.", image: photo("lassi", "Two painted goblets of lassi with saffron", 900, 1193, "50% 65%") },
    { id: "chai", name: "Charcoal chai", hindi: "चाय", line: "Assam leaf, ginger, green cardamom", price: 95, diet: "veg", cat: "drink", heat: 0, glutenFree: true, serves: "1", contains: "Milk", more: "Boiled three times. Delivered in a flask.", image: photo("chai", "A tray of small glasses of milky tea", 1100, 760) },
    { id: "coffee", name: "Filter coffee", hindi: "फ़िल्टर कॉफ़ी", line: "Chikmagalur beans, a little chicory, brass tumbler", price: 125, diet: "veg", cat: "drink", heat: 0, jain: true, glutenFree: true, serves: "1", contains: "Milk", more: "Our one southern habit. Pour it from a height.", image: photo("coffee", "Filter coffee in a brass tumbler and bowl", 900, 1096) },
  ] as Dish[],
  order: {
    /** GST on restaurant food in India is usually 5%. Check the right rate with the client's accountant. */
    gst: 0.05,
    packing: 30,
    delivery: 49,
    freeDeliveryOver: 999,
    deliveryMinimum: 399,
    pincodes: ["110030", "110016", "110017", "110068", "110074"],
    readyIn: 30,
    deliverIn: 50,
    payments: ["UPI at the door", "Cash", "Card machine at the door"],
  },
  room: {
    title: "Book the room, not just the table",
    text: "Forty-two seats in a restored haveli. We hold your table for fifteen minutes and for as long as it takes to find parking.",
    image: photo("lamps", "Glowing glass lamps above burgundy chairs", 1300, 1950),
    areas: [
      { id: "lamp", name: "Lamp room", text: "The lively one" },
      { id: "library", name: "Library", text: "Quiet, wood-lined" },
      { id: "window", name: "By the window", text: "Good for lunch" },
    ],
    maxGuests: 8,
  },
  gallery: [
    photo("hall", "The main hall under a large glowing glass ceiling lamp", 1600, 1067),
    photo("chef", "A cook at work in a dark kitchen", 1100, 1650),
    photo("hero", "A hand with bangles reaching into copper bowls of curry", 1900, 1900),
    photo("library", "Tables in a wood-panelled room lined with shelves", 1200, 1570),
    photo("pour", "Syrup falling from a spoon onto sweets in a brass dish", 1100, 1375),
    photo("corner", "A table for two beside a tall curtained window", 1100, 1650),
  ],
} as const satisfies SiteBase & Record<string, unknown>;
