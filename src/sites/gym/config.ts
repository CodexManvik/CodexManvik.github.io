import { photo, type Hours, type Img, type SiteBase } from "../shared/util.ts";

/* FORGE FITNESS CLUB: everything a client would change is in this file. See docs/TEMPLATES.md. */

export type Kind = "Strength" | "Conditioning" | "Boxing" | "Mobility";
export type Level = "Beginner" | "All levels" | "Experienced";
export interface GymClass {
  id: string;
  name: string;
  kind: Kind;
  level: Level;
  coach: string;
  minutes: number;
  places: number;
  about: string;
  bring: string;
}
export interface Plan {
  id: string;
  name: string;
  who: string;
  /** Rupees per month when paying monthly. The discount for longer terms is in `terms`. */
  monthly: number;
  best?: boolean;
}
export interface Coach {
  id: string;
  name: string;
  role: string;
  about: string;
  certs: string;
  image: Img;
}
export interface Goal {
  id: string;
  label: string;
  title: string;
  text: string;
  /** Monday to Sunday: what to do and how hard, 0 (rest) to 3. */
  week: [string, number][];
  coach: string;
  plan: string;
  expect: string;
}

export const site = {
  demo: true,
  /** Where bookings are posted once demo is false. See "Connect a backend" in docs/TEMPLATES.md. */
  endpoint: "",
  id: "gym",
  name: "FORGE Fitness Club",
  /** Leave logo empty to use the built-in wordmark. Or set it to an image path, such as "img/logo.svg". */
  logo: "",
  /** The first "o" in the wordmark is drawn as a weight plate. */
  logoWord: "FORGE",
  meta: {
    title: "FORGE Fitness Club, Baner, Pune (demo website)",
    description: "A demo website for a fictional gym, with memberships, a weekly timetable and free trial booking.",
    themeColor: "#191b18",
  },
  colors: { coal: "#191b18", steel: "#2a2d29", chalk: "#f1f0ea", lime: "#cdf545", ash: "#a9ada4", line: "#454943" },
  contact: {
    phone: "+91 20 0000 0000",
    whatsapp: "910000000000",
    email: "train@forge.example",
    address: ["Mill 3, Baner Road", "Baner, Pune 411045"],
    note: "Two-wheeler and car parking at the back gate. Lockers and showers on the ground floor.",
    mapUrl: "https://maps.google.com/?q=Baner+Pune",
  },
  social: [
    { name: "Instagram", url: "https://instagram.com/" },
    { name: "YouTube", url: "https://youtube.com/" },
  ],
  hours: [[["07:00", "13:00"]], [["05:30", "22:30"]], [["05:30", "22:30"]], [["05:30", "22:30"]], [["05:30", "22:30"]], [["05:30", "22:30"]], [["06:00", "20:00"]]] as Hours,
  hero: {
    title: ["Iron does", "not care", "who you are."],
    text: "Neither do we. Eleven racks, four coaches and a programme with your name on it, whether it is day one or year ten.",
    image: photo("hero", "A woman with a loaded barbell across her back, seen from behind", 1900, 1268, "55% 30%"),
  },
  goals: [
    { id: "strong", label: "Get stronger", title: "Three lifts, more weight each week", text: "You learn the squat, press and deadlift, then add a little weight every session until that stops working. Then we change the plan.", week: [["Barbell club", 3], ["Rest", 0], ["Barbell club", 3], ["Mobility", 1], ["Barbell club", 3], ["Walk", 1], ["Rest", 0]], coach: "vikram", plan: "unlimited", expect: "Most beginners add weight to the bar in every one of the first eight weeks." },
    { id: "lean", label: "Lose fat", title: "Lift first, then breathe hard", text: "Strength work keeps the muscle you have. Conditioning burns the rest. We talk about food once a week, without banning rice.", week: [["Barbell club", 3], ["Engine", 2], ["Rest", 0], ["Barbell club", 3], ["Engine", 2], ["Walk", 1], ["Rest", 0]], coach: "imran", plan: "coached", expect: "A steady half a kilo a week beats a fast month that comes back." },
    { id: "fit", label: "Get my breath back", title: "Climb the stairs without noticing", text: "Two short, hard sessions and one easy, long one. Your heart rate tells us when to push and when to ease off.", week: [["Engine", 2], ["Rest", 0], ["Spin", 2], ["Mobility", 1], ["Engine", 2], ["Long walk", 1], ["Rest", 0]], coach: "imran", plan: "unlimited", expect: "Most people notice easier stairs in about four weeks." },
    { id: "box", label: "Learn to box", title: "Stance, jab, breathe, repeat", text: "Footwork and pads before any contact. Sparring is optional and only when Tara says you are ready.", week: [["Boxing basics", 2], ["Rest", 0], ["Boxing basics", 2], ["Barbell club", 3], ["Rest", 0], ["Open ring", 2], ["Rest", 0]], coach: "tara", plan: "unlimited", expect: "Expect to throw a clean one-two by the end of the first month." },
  ] as Goal[],
  classes: [
    { id: "barbell", name: "Barbell club", kind: "Strength", level: "All levels", coach: "vikram", minutes: 60, places: 12, about: "Squat, press or deadlift, then two accessory lifts. Each rack has two people and Vikram walks the floor.", bring: "Flat shoes. We have belts and chalk." },
    { id: "first", name: "First lifts", kind: "Strength", level: "Beginner", coach: "leah", minutes: 50, places: 8, about: "For anyone who has never touched a barbell, or was taught badly. You start with a stick.", bring: "Clothes you can squat in." },
    { id: "heavy", name: "Heavy singles", kind: "Strength", level: "Experienced", coach: "vikram", minutes: 75, places: 6, about: "Work up to one hard rep and back off. You should already squat your body weight.", bring: "Your training log." },
    { id: "engine", name: "Engine", kind: "Conditioning", level: "All levels", coach: "imran", minutes: 45, places: 16, about: "Rower, sled, bike and ropes in timed blocks. You work at your own pace, but you do work.", bring: "A towel and a big bottle of water." },
    { id: "spin", name: "Spin", kind: "Conditioning", level: "All levels", coach: "leah", minutes: 45, places: 18, about: "Hills and sprints on the bike. The lights are low and nobody can see your numbers but you.", bring: "Any trainers. Clips are optional." },
    { id: "boxing", name: "Boxing basics", kind: "Boxing", level: "Beginner", coach: "tara", minutes: 60, places: 12, about: "Stance, footwork, jab and cross on the bags and pads. No contact.", bring: "Hand wraps, or buy a pair at the desk." },
    { id: "ring", name: "Open ring", kind: "Boxing", level: "Experienced", coach: "tara", minutes: 75, places: 8, about: "Technical sparring with headguards. Ask Tara before you book your first one.", bring: "Gumshield, 16 oz gloves, headguard." },
    { id: "mobility", name: "Mobility", kind: "Mobility", level: "All levels", coach: "leah", minutes: 40, places: 16, about: "Hips, shoulders and ankles. The class that makes the other classes feel better.", bring: "Nothing. Mats are here." },
  ] as GymClass[],
  /** [day (0 is Sunday), start time, class id] */
  timetable: [
    [1, "06:00", "barbell"], [1, "07:15", "engine"], [1, "12:30", "mobility"], [1, "18:30", "first"], [1, "19:30", "boxing"],
    [2, "06:00", "spin"], [2, "07:15", "first"], [2, "18:30", "engine"], [2, "19:30", "heavy"],
    [3, "06:00", "barbell"], [3, "07:15", "boxing"], [3, "18:30", "spin"], [3, "19:30", "boxing"],
    [4, "06:00", "engine"], [4, "07:15", "mobility"], [4, "18:30", "barbell"], [4, "19:30", "first"],
    [5, "06:00", "barbell"], [5, "07:15", "engine"], [5, "18:30", "heavy"], [5, "19:30", "mobility"],
    [6, "07:00", "first"], [6, "08:30", "engine"], [6, "10:00", "ring"], [6, "17:00", "spin"],
    [0, "08:00", "mobility"], [0, "09:30", "spin"],
  ] as [number, string, string][],
  terms: [
    { id: "monthly", label: "Monthly", months: 1, off: 0, note: "Cancel any month" },
    { id: "quarterly", label: "Quarterly", months: 3, off: 0.1, note: "10% off" },
    { id: "annual", label: "Annual", months: 12, off: 0.25, note: "25% off" },
  ],
  joining: { fee: 999, freeOn: "annual" },
  plans: [
    { id: "floor", name: "Floor", who: "You know what you are doing and want the racks.", monthly: 2499 },
    { id: "unlimited", name: "Unlimited", who: "The floor and every class on the timetable.", monthly: 3999, best: true },
    { id: "coached", name: "Coached", who: "A coach, a written programme and someone who notices when you skip.", monthly: 8999 },
  ] as Plan[],
  /** One column per plan, in the same order. true and false become a tick and a dash. */
  compare: [
    { label: "Gym floor, all opening hours", has: [true, true, true] },
    { label: "Lockers and showers", has: [true, true, true] },
    { label: "Classes", has: ["2 a month", "Unlimited", "Unlimited"] },
    { label: "Programme review", has: ["When you join", "Every 12 weeks", "Every 2 weeks"] },
    { label: "One-to-one coaching", has: [false, "1 session", "8 sessions a month"] },
    { label: "Food plan and check-ins", has: [false, false, true] },
    { label: "Guest passes", has: ["1 a month", "2 a month", "4 a month"] },
    { label: "Freeze your membership", has: [false, "30 days a year", "60 days a year"] },
  ] as { label: string; has: (string | boolean)[] }[],
  coaches: [
    { id: "vikram", name: "Vikram Shetty", role: "Head coach, strength", about: "Will film your squat, say one thing about it, and be right.", certs: "NSCA-CSCS, 11 years coaching", image: photo("coach-vikram", "Vikram Shetty with hands on hips, wearing a shirt that says Coach", 1000, 1500, "50% 25%") },
    { id: "tara", name: "Tara Bhosale", role: "Boxing", about: "Former state-level amateur. Quiet until the bell, then very much not.", certs: "National-level coaching diploma", image: photo("coach-tara", "Tara Bhosale throwing a punch, seen from a low angle", 1000, 1499, "50% 20%") },
    { id: "imran", name: "Imran Qureshi", role: "Conditioning and food", about: "Writes the Engine sessions and does them first, so you know they are possible.", certs: "ACE personal trainer, sports nutrition certificate", image: photo("coach-imran", "Imran Qureshi smiling", 1000, 1500, "50% 25%") },
    { id: "leah", name: "Leah D'Souza", role: "First lifts and mobility", about: "The person to see if gyms make you nervous. They used to make her nervous too.", certs: "ACSM-CPT, 7 years coaching", image: photo("coach-leah", "Leah D'Souza standing in low light", 1000, 1500, "50% 20%") },
  ] as Coach[],
  floor: {
    title: "Nine thousand square feet, and no waiting for a rack",
    kit: [
      ["11", "power racks"],
      ["2,400 kg", "of plates"],
      ["2.5 to 60 kg", "dumbbells, in pairs"],
      ["18", "spin bikes"],
      ["1", "full-size ring"],
      ["25 m", "indoor track"],
    ],
    photos: [
      photo("glass", "Racks and benches beside tall windows", 1500, 1001),
      photo("track", "Indoor running track beside the gym floor", 1100, 1652),
      photo("rack", "Barbell resting in a rack", 1100, 1491),
      photo("dumbbells", "Rows of dumbbells", 1400, 906),
      photo("ring", "Boxing ring with a towel over the corner post", 1400, 934),
      photo("spin", "Spin bikes in a dark studio", 1100, 1652),
      photo("chalk", "An athlete chalking up beside a loaded barbell", 1100, 1598),
    ],
  },
  break: { image: photo("seated", "An athlete bent over a barbell, about to lift", 1600, 1067, "50% 40%"), text: "Some days you lift it. Some days you just turn up. Both count." },
  bmi: {
    /** Cut-offs commonly used for adults in India. They are lower than the global ones. */
    bands: [
      { upTo: 18.5, label: "Underweight", say: "Eating enough comes before training hard. Talk to a doctor if the weight came off without you trying." },
      { upTo: 23, label: "Healthy range", say: "Good place to build from. Strength is the best next thing to work on." },
      { upTo: 25, label: "Overweight", say: "Two or three strength sessions a week and a daily walk move this number more than you would expect." },
      { upTo: 99, label: "Obese", say: "Start easy and stay regular. If you have not had a check-up in a while, get one first." },
    ],
    note: "BMI is a rough screening number for adults. It cannot tell muscle from fat, and it does not apply during pregnancy or to anyone under 18. It is not medical advice. Your numbers stay on this page.",
  },
} as const satisfies SiteBase & Record<string, unknown>;
