import { photo, type Hours, type Img, type SiteBase } from "../shared/util.ts";

/* IVORY DENTAL STUDIO: everything a client would change is in this file. See docs/TEMPLATES.md. */

export interface Treatment {
  id: string;
  name: string;
  line: string;
  /** Starting price in rupees. */
  from: number;
  unit?: string;
  minutes: number;
  visits: string;
  about: string;
  steps: string[];
  after: string;
  image: Img;
  /** ids of the doctors who do it. */
  doctors: string[];
}
export interface Doctor {
  id: string;
  name: string;
  role: string;
  studied: string;
  about: string;
  speaks: string;
  /** 0 is Sunday. */
  days: number[];
  image: Img;
}

export const site = {
  demo: true,
  /** Where bookings are posted once demo is false. See "Connect a backend" in docs/TEMPLATES.md. */
  endpoint: "",
  id: "dental",
  name: "Ivory Dental Studio",
  /** Leave logo empty to use the drawn tooth mark beside the name. Or set it to an image path, such as "img/logo.svg". */
  logo: "",
  logoWords: ["Ivory", "Dental Studio"],
  meta: {
    title: "Ivory Dental Studio, Indiranagar, Bengaluru (demo website)",
    description: "A demo website for a fictional dental clinic, with treatments, fees and appointment booking.",
    themeColor: "#f8f6f0",
  },
  colors: {
    ivory: "#f8f6f0",
    mist: "#e3e9df",
    sage: "#a8b8a4",
    forest: "#1f3a30",
    ink: "#1b2722",
    sand: "#ddd3c3",
  },
  contact: {
    phone: "+91 80 0000 0000",
    whatsapp: "910000000000",
    email: "hello@ivorydental.example",
    address: ["14, Banyan Lane, Indiranagar", "Bengaluru 560038"],
    landmark: "Two minutes on foot from the metro station. Parking for six cars behind the building.",
    mapUrl: "https://maps.google.com/?q=Indiranagar+Bengaluru",
  },
  social: [
    { name: "Instagram", url: "https://instagram.com/" },
    { name: "Google reviews", url: "https://google.com/maps" },
  ],
  hours: [
    [["10:00", "14:00"]],
    [["09:30", "13:30"], ["15:00", "20:00"]],
    [["09:30", "13:30"], ["15:00", "20:00"]],
    null,
    [["09:30", "13:30"], ["15:00", "20:00"]],
    [["09:30", "13:30"], ["15:00", "20:00"]],
    [["09:30", "17:30"]],
  ] as Hours,
  hero: {
    title: "You see what we see. Then you decide.",
    text: "Every visit starts with photos of your own teeth on a screen, an explanation in plain language and a written fee. Treatment comes after that, and only if you want it.",
    image: photo("hero", "A woman in a dental chair smiling, holding a hand mirror", 1600, 2133, "60% 30%"),
  },
  visit: {
    title: "Your first forty minutes",
    image: photo("consult", "A dentist and a patient talking beside the dental chair", 1400, 1050),
    steps: [
      { at: "0 min", title: "Sit down, not back", text: "We talk first, in ordinary chairs. Tell us what hurts, what worries you and what you would rather avoid." },
      { at: "10 min", title: "Photos and an X-ray", text: "A small camera takes about twelve pictures. If an X-ray is needed, we say why before taking it." },
      { at: "25 min", title: "See it on the screen", text: "Your dentist goes through the pictures with you, tooth by tooth." },
      { at: "35 min", title: "A written plan", text: "What is urgent, what can wait, and what each part costs. Take it home and think about it." },
    ],
  },
  concerns: [
    { id: "pain", label: "Something hurts", teeth: [2], treatments: ["root-canal", "filling", "checkup"], note: "Book the earliest slot you can. Pain that keeps you awake is worth a call first." },
    { id: "colour", label: "Stains or dull colour", teeth: [4, 5, 6, 7, 8, 9], treatments: ["whitening", "cleaning"], note: "Cleaning often changes more than people expect. We suggest it before whitening." },
    { id: "gaps", label: "Gaps or crooked teeth", teeth: [3, 4, 5, 6, 7, 8, 9, 10], treatments: ["aligners", "checkup"], note: "You see a 3D preview of the result before you commit to anything." },
    { id: "missing", label: "A missing tooth", teeth: [11], treatments: ["implant", "crown"], note: "The sooner a gap is filled, the less the teeth around it move." },
    { id: "wisdom", label: "Sore at the back", teeth: [0, 13], treatments: ["wisdom", "checkup"], note: "Not every wisdom tooth has to come out. An X-ray settles it." },
    { id: "routine", label: "Just due a check-up", teeth: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13], treatments: ["checkup", "cleaning", "kids"], note: "Every six months suits most people. Yours may be longer." },
  ],
  treatments: [
    { id: "checkup", name: "Check-up and consultation", line: "Photos, an X-ray if needed and a written plan", from: 600, minutes: 40, visits: "1 visit", about: "The place to start if you are new here or not sure what you need. You leave with your photos and a plan you can act on now or later.", steps: ["A conversation about your teeth and general health", "Twelve close-up photos, shown to you on a screen", "An X-ray, only when the photos raise a question", "A written plan with fees"], after: "Nothing to recover from. You can go straight back to work.", image: photo("scan", "A dentist pointing at a dental scan on a tablet", 1200, 800), doctors: ["meera", "arjun", "kabir"] },
    { id: "cleaning", name: "Cleaning and polishing", line: "Removes hard deposits that brushing cannot", from: 1500, minutes: 45, visits: "1 visit", about: "An ultrasonic cleaning followed by a polish. It protects your gums, and tea and coffee stains usually go with it.", steps: ["Gum check and measurement", "Ultrasonic cleaning above and just below the gum line", "Polish with a fine paste", "Advice on the spots your brush is missing"], after: "Teeth can feel sensitive to cold for a day or two.", image: photo("tools", "A gloved hand holding dental instruments", 1000, 1500), doctors: ["meera", "arjun", "kabir"] },
    { id: "filling", name: "Tooth-coloured filling", line: "Repairs a cavity without a metal patch", from: 1800, unit: "per tooth", minutes: 45, visits: "1 visit", about: "We remove the decayed part and rebuild the tooth with a resin matched to its shade. Most people cannot spot it afterwards.", steps: ["Shade matching in daylight", "Numbing gel, then a local anaesthetic if needed", "Decay removed and the resin built up in layers", "Bite check and polish"], after: "Wait until the numbness goes before you eat.", image: photo("xray", "A dentist showing a patient a dental image on a wall screen", 1400, 1050), doctors: ["meera", "arjun"] },
    { id: "root-canal", name: "Root canal treatment", line: "Saves an infected tooth and stops the pain", from: 6500, unit: "per tooth", minutes: 75, visits: "1 or 2 visits", about: "The infected tissue inside the tooth is removed, and the space is cleaned and sealed. With modern anaesthetic it feels much like a long filling.", steps: ["Anaesthetic, and time for it to work", "The canals are cleaned under magnification", "The tooth is sealed", "A crown is fitted later if the tooth needs one, and quoted separately"], after: "Mild soreness for two or three days is normal.", image: photo("chair", "A dental chair and equipment in a bright room", 1100, 1650), doctors: ["arjun"] },
    { id: "whitening", name: "Teeth whitening", line: "One session in the chair, with your gums protected", from: 9000, minutes: 90, visits: "1 visit", about: "A professional gel applied in timed rounds. We photograph your shade before and after, so the change is measured and not guessed.", steps: ["Check-up and cleaning first, if they are due", "Gums covered and protected", "Up to three rounds of gel", "Shade compared with your starting photo"], after: "Skip coffee, tea and turmeric for 48 hours.", image: photo("smile", "Close view of a smiling woman with curly hair", 1400, 933), doctors: ["meera", "kabir"] },
    { id: "aligners", name: "Clear aligners", line: "Straightens teeth without metal braces", from: 85000, unit: "full course", minutes: 60, visits: "6 to 14 months", about: "A series of clear trays that move your teeth a little at a time. You take them out to eat and brush.", steps: ["3D scan, with no putty", "A preview of the final position before you decide", "New trays every one or two weeks", "A short check every six weeks"], after: "Expect some pressure for a day or two with each new tray.", image: photo("retainer", "Hands holding a clear aligner and its case", 1200, 857), doctors: ["kabir"] },
    { id: "crown", name: "Ceramic crown", line: "A strong cover for a weak or broken tooth", from: 12000, unit: "per tooth", minutes: 60, visits: "2 visits", about: "A zirconia cap made to match the teeth beside it. We recommend one after most root canals on back teeth.", steps: ["The tooth is shaped and scanned", "You wear a temporary crown for about a week", "The final crown is checked for colour and bite", "It is bonded in place"], after: "Chew on the other side for a day.", image: photo("model", "Hands holding a model of teeth and pointing at one tooth", 1200, 900), doctors: ["meera", "arjun"] },
    { id: "implant", name: "Dental implant", line: "Replaces a missing tooth from the root up", from: 38000, unit: "per tooth", minutes: 90, visits: "3 visits over 3 to 4 months", about: "A titanium post takes the place of the root, and a crown goes on top. The teeth next to it are not touched.", steps: ["3D scan to measure the bone", "The post is placed under local anaesthetic", "Three months or so for the bone to heal around it", "The crown is fitted"], after: "Soft food for a few days, and a check after one week.", image: photo("implant", "A gloved hand holding a model of a dental implant", 1000, 1500), doctors: ["arjun"] },
    { id: "wisdom", name: "Wisdom tooth removal", line: "Only when the X-ray says it should go", from: 5500, unit: "per tooth", minutes: 60, visits: "1 visit", about: "We take the tooth out when it is trapped, decayed or damaging its neighbour. If it can safely stay, we say so.", steps: ["X-ray and a clear yes or no", "Local anaesthetic", "Removal, with stitches if needed", "A follow-up call the next day"], after: "Plan for two quiet days and cold, soft food.", image: photo("room", "A bright treatment room with a dental chair", 1500, 1003), doctors: ["arjun"] },
    { id: "kids", name: "Children's visit", line: "For ages 3 to 12, at the child's pace", from: 800, minutes: 30, visits: "1 visit", about: "The first visit is mostly about the chair, the light and the mirror. If your child has had enough, we stop and try another day.", steps: ["A ride in the chair", "Counting teeth together", "Cleaning or a fluoride coat if it helps", "Brushing practice for child and parent"], after: "No treatment is ever done on a first visit unless it is urgent.", image: photo("garden-room", "A treatment room with a large window onto a garden", 1500, 1000), doctors: ["meera"] },
  ] as Treatment[],
  doctors: [
    { id: "meera", name: "Dr. Meera Raghavan", role: "Family and cosmetic dentistry", studied: "BDS, MDS (Conservative Dentistry)", about: "Sees most of our families. Known for drawing on the back of the treatment plan until it makes sense.", speaks: "English, Kannada, Tamil", days: [1, 2, 4, 5, 6], image: photo("dr-meera", "Dr. Meera Raghavan in a white coat", 1000, 667, "50% 20%") },
    { id: "arjun", name: "Dr. Arjun Khanna", role: "Root canals, implants and surgery", studied: "BDS, MDS (Oral Surgery)", about: "Takes the complicated cases, and likes to tell you when you do not need him.", speaks: "English, Hindi, Punjabi", days: [1, 2, 4, 5], image: photo("dr-arjun", "Dr. Arjun Khanna with a stethoscope around his neck", 1000, 1285, "50% 20%") },
    { id: "kabir", name: "Dr. Kabir Sethi", role: "Aligners and orthodontics", studied: "BDS, MDS (Orthodontics)", about: "Plans every aligner case himself, and shows you the preview before you pay for anything.", speaks: "English, Hindi", days: [2, 5, 6, 0], image: photo("dr-kabir", "Dr. Kabir Sethi in a white coat", 1000, 1500, "50% 15%") },
  ] as Doctor[],
  gallery: [
    { image: photo("waiting", "Waiting area with dark chairs and an olive tree", 1200, 1404), text: "Waiting area. We aim to keep you here for under ten minutes." },
    { image: photo("garden-room", "Treatment room with a glass wall onto a courtyard", 1500, 1000), text: "The garden room, which nervous patients tend to ask for." },
    { image: photo("corridor", "A pale corridor with a person seated by a lit panel", 1100, 1600), text: "A quiet corner for recovery after longer treatments." },
    { image: photo("room", "Treatment room with white cabinets", 1500, 1003), text: "Room two, used for scans and aligners." },
    { image: photo("reception", "Reception desk in front of a dark timber wall", 1500, 844), text: "Front desk. Fees are confirmed here before treatment, not after." },
  ],
  compare: [
    { id: "whitening", label: "Whitening", before: "Yellowed by tea and time", after: "Several shades lighter after one session" },
    { id: "aligners", label: "Aligners", before: "Crowded front teeth", after: "In line after a full course" },
  ],
  faq: [
    { q: "Will it hurt?", a: "Most treatments need only a numbing gel or a local anaesthetic, and we wait until it has worked. Raise your left hand at any time and we stop." },
    { q: "Do I pay everything on the first day?", a: "No. You pay for each visit as it happens. Aligners and implants can be split into monthly parts, which we write into your plan." },
    { q: "Can I use dental insurance?", a: "Most Indian health policies cover dental work only after an accident. Give us your policy and we will tell you what is worth claiming, and give you the paperwork." },
    { q: "How are your instruments cleaned?", a: "Everything reusable goes through a steam steriliser in a sealed pouch, and the pouch is opened in front of you." },
    { q: "What if I need to cancel?", a: "Cancel online or by phone up to four hours before. There is no charge." },
  ],
} as const satisfies SiteBase & Record<string, unknown>;
