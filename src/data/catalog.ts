import type { ImageKey } from "./images";

/* ───────────── Types ───────────── */
export const CATEGORIES = [
  "Corporate Merchandise",
  "Employee Welcome Kits",
  "Premium Gifts",
  "Festive Hampers",
  "Technology Gifts",
] as const;
export type Category = (typeof CATEGORIES)[number];

export type OccasionId = "welcome" | "appreciation" | "festivals" | "client" | "dealer" | "events";
export type BudgetId = "under-500" | "500-1000" | "1000-2500" | "above-2500";

export interface Product {
  id: string;
  name: string;
  category: Category;
  description: string;
  priceMin: number;
  priceMax: number;
  moq: number | null;
  customisable: boolean;
  customisation?: string;
  occasions: OccasionId[];
  image: ImageKey;
  badge?: "Bestseller" | "New" | "Premium";
  featured?: boolean;
}

/* ───────────── Occasions ───────────── */
export const OCCASIONS: { id: OccasionId; title: string; blurb: string; image: ImageKey }[] = [
  { id: "welcome", title: "Employee Welcome Kits", blurb: "Day-one kits that make new hires feel at home.", image: "kraftBoxes" },
  { id: "appreciation", title: "Employee Appreciation", blurb: "Milestones, awards and thank-you moments.", image: "teamOffice" },
  { id: "festivals", title: "Festivals & Celebrations", blurb: "Diwali, New Year and seasonal hampers.", image: "redGifts" },
  { id: "client", title: "Client Appreciation", blurb: "Premium gestures that strengthen relationships.", image: "goldWrap" },
  { id: "dealer", title: "Dealer & Partner Gifting", blurb: "Recognise your channel network at scale.", image: "handshake" },
  { id: "events", title: "Corporate Events", blurb: "Conference kits, delegate gifts and giveaways.", image: "conference" },
];

/* ───────────── Budgets ───────────── */
export const BUDGETS: { id: BudgetId; label: string; short: string; min: number; max: number; note: string }[] = [
  { id: "under-500", label: "Under ₹500", short: "< ₹500", min: 0, max: 499, note: "High-volume essentials" },
  { id: "500-1000", label: "₹500 – ₹1,000", short: "₹500–1K", min: 500, max: 999, note: "Everyday branded favourites" },
  { id: "1000-2500", label: "₹1,000 – ₹2,500", short: "₹1K–2.5K", min: 1000, max: 2499, note: "Curated kits & hampers" },
  { id: "above-2500", label: "Premium · Above ₹2,500", short: "₹2.5K+", min: 2500, max: Infinity, note: "Leadership & key clients" },
];

export const budgetOf = (p: Pick<Product, "priceMin">): BudgetId =>
  BUDGETS.find((b) => p.priceMin >= b.min && p.priceMin <= b.max)!.id;

/* ───────────── Products (indicative prices, ₹ per unit, excl. GST) ───────────── */
export const PRODUCTS: Product[] = [
  // Corporate Merchandise
  { id: "cm-01", name: "Insulated Steel Bottle · 750 ml", category: "Corporate Merchandise", description: "Double-wall vacuum flask, 24h cold / 12h hot. Powder-coated matte finish.", priceMin: 449, priceMax: 690, moq: 50, customisable: true, customisation: "Laser engraving, 1-colour print", occasions: ["welcome", "appreciation", "events"], image: "bottleGreen", badge: "Bestseller", featured: true },
  { id: "cm-02", name: "Personalised Hardbound Notebook", category: "Corporate Merchandise", description: "A5, 192 ruled pages, elastic closure and ribbon marker.", priceMin: 249, priceMax: 420, moq: 100, customisable: true, customisation: "Debossed logo, name foiling", occasions: ["welcome", "events", "dealer"], image: "notebookWhite" },
  { id: "cm-03", name: "Executive Metal Pen", category: "Corporate Merchandise", description: "Brass body roller pen in a gift sleeve with a smooth German refill.", priceMin: 189, priceMax: 350, moq: 100, customisable: true, customisation: "Laser-engraved name or logo", occasions: ["events", "dealer", "welcome"], image: "penBlack" },
  { id: "cm-04", name: "Commuter Laptop Backpack", category: "Corporate Merchandise", description: "15.6\" padded compartment, water-resistant fabric, USB pass-through.", priceMin: 1290, priceMax: 1890, moq: 25, customisable: true, customisation: "Embroidered or rubber-patch logo", occasions: ["welcome", "appreciation"], image: "backpackBlue", featured: true },
  { id: "cm-05", name: "Kraft Canvas Tote", category: "Corporate Merchandise", description: "Heavy 12 oz canvas, reinforced handles, inside pocket.", priceMin: 149, priceMax: 260, moq: 200, customisable: true, customisation: "Screen print up to 2 colours", occasions: ["events", "festivals"], image: "toteKraft" },
  { id: "cm-06", name: "Matte Ceramic Coffee Mug", category: "Corporate Merchandise", description: "330 ml stoneware mug, dishwasher safe, gift-boxed.", priceMin: 199, priceMax: 320, moq: 50, customisable: true, customisation: "Sublimation or ceramic decal", occasions: ["welcome", "appreciation"], image: "mugWhite" },
  { id: "cm-07", name: "Wooden Desk Organiser", category: "Corporate Merchandise", description: "Acacia wood tidy with phone stand, pen well and card slot.", priceMin: 690, priceMax: 990, moq: 30, customisable: true, customisation: "Laser-etched logo", occasions: ["appreciation", "client"], image: "deskPlants" },

  // Employee Welcome Kits
  { id: "wk-01", name: "Day One Welcome Box", category: "Employee Welcome Kits", description: "Rigid kraft box with notebook, bottle, pen, lanyard and welcome card.", priceMin: 1490, priceMax: 2200, moq: 20, customisable: true, customisation: "Branded box, personalised card & contents", occasions: ["welcome"], image: "kraftBoxes", badge: "Bestseller", featured: true },
  { id: "wk-02", name: "2027 Dated Diary", category: "Employee Welcome Kits", description: "PU-leather cover diary with planner pages and company calendar inserts.", priceMin: 320, priceMax: 540, moq: 100, customisable: true, customisation: "Logo debossing, custom insert pages", occasions: ["welcome", "festivals", "dealer"], image: "diaryWriting", badge: "New" },
  { id: "wk-03", name: "Onboarding Hydration Kit", category: "Employee Welcome Kits", description: "Tritan bottle, coaster and tea sampler in a sleeve.", priceMin: 390, priceMax: 560, moq: 50, customisable: true, customisation: "Printed bottle & sleeve", occasions: ["welcome"], image: "bottleClear" },
  { id: "wk-04", name: "ID Card Holder & Lanyard Set", category: "Employee Welcome Kits", description: "Vegan-leather card holder with woven lanyard in brand colours.", priceMin: 99, priceMax: 180, moq: 200, customisable: true, customisation: "Woven lanyard, embossed holder", occasions: ["welcome", "events"], image: "wallet" },
  { id: "wk-05", name: "Personalised Stationery Pack", category: "Employee Welcome Kits", description: "Notepad, sticky notes, pencils and ruler in a branded pouch.", priceMin: 280, priceMax: 450, moq: 100, customisable: true, customisation: "Full-colour print on all items", occasions: ["welcome", "events"], image: "stationery" },

  // Premium Gifts
  { id: "pg-01", name: "Executive Gift Set", category: "Premium Gifts", description: "Diary, metal pen, card holder and keychain in a magnetic gift box.", priceMin: 1890, priceMax: 2900, moq: 25, customisable: true, customisation: "Name foiling on every item", occasions: ["client", "appreciation", "dealer"], image: "flatlayDark", badge: "Premium", featured: true },
  { id: "pg-02", name: "Leatherette Laptop Sleeve & Wallet", category: "Premium Gifts", description: "Matching tan leatherette sleeve and bi-fold wallet.", priceMin: 2490, priceMax: 3400, moq: 20, customisable: true, customisation: "Blind-debossed monogram", occasions: ["client", "appreciation"], image: "leatherBag", featured: true },
  { id: "pg-03", name: "Signature Fountain Pen", category: "Premium Gifts", description: "Lacquered barrel, gold-tone trims, presentation case.", priceMin: 1450, priceMax: 2600, moq: 10, customisable: true, customisation: "Engraving on barrel & case", occasions: ["client", "appreciation"], image: "slimPen" },
  { id: "pg-04", name: "Wooden Keepsake Gift Box", category: "Premium Gifts", description: "Sheesham wood hinged box — fill with curated items of your choice.", priceMin: 2600, priceMax: 4800, moq: 15, customisable: true, customisation: "Laser-engraved lid, custom fill", occasions: ["client", "festivals"], image: "twineBoxes", badge: "Premium" },
  { id: "pg-05", name: "Minimal Analog Desk Watch", category: "Premium Gifts", description: "Brushed steel case, sapphire-coated glass, 2-year warranty.", priceMin: 3200, priceMax: 5600, moq: 10, customisable: true, customisation: "Dial or caseback logo", occasions: ["appreciation", "client"], image: "watch", badge: "Premium" },

  // Festive Hampers
  { id: "fh-01", name: "Artisan Chocolate Hamper", category: "Festive Hampers", description: "16 handcrafted chocolates and brownie bites in a gold-foil box.", priceMin: 890, priceMax: 1650, moq: 25, customisable: true, customisation: "Branded sleeve & greeting card", occasions: ["festivals", "client"], image: "chocolates", featured: true },
  { id: "fh-02", name: "Premium Dry Fruit Box", category: "Festive Hampers", description: "Almonds, cashews, pistachios and dates in a 4-compartment box.", priceMin: 990, priceMax: 2400, moq: 25, customisable: true, customisation: "Custom lid print", occasions: ["festivals", "dealer", "client"], image: "almonds", badge: "Bestseller" },
  { id: "fh-03", name: "Coffee Connoisseur Set", category: "Festive Hampers", description: "Single-estate Coorg coffee, ceramic mug and French press.", priceMin: 1590, priceMax: 2450, moq: 20, customisable: true, customisation: "Branded packaging", occasions: ["festivals", "appreciation", "client"], image: "coffeeBag" },
  { id: "fh-04", name: "Darjeeling Tea & Cookies Set", category: "Festive Hampers", description: "First-flush tea, butter cookies and a pair of cups.", priceMin: 1190, priceMax: 1890, moq: 20, customisable: true, customisation: "Logo on tin & card", occasions: ["festivals", "appreciation"], image: "teaCookies" },
  { id: "fh-05", name: "Grand Festive Gift Box", category: "Festive Hampers", description: "Sweets, dry fruits, diya set and candle in a rigid festive box.", priceMin: 2690, priceMax: 4500, moq: 15, customisable: true, customisation: "Fully branded box & ribbon", occasions: ["festivals", "client", "dealer"], image: "redGifts", badge: "Premium", featured: true },
  { id: "fh-06", name: "Brownie Celebration Tray", category: "Festive Hampers", description: "Assorted fudge brownies, freshly baked and boxed.", priceMin: 690, priceMax: 990, moq: 30, customisable: false, occasions: ["events", "festivals"], image: "brownies" },

  // Technology Gifts
  { id: "tg-01", name: "10,000 mAh Slim Power Bank", category: "Technology Gifts", description: "USB-C PD 20W, aluminium shell, BIS certified.", priceMin: 990, priceMax: 1490, moq: 25, customisable: true, customisation: "Laser-engraved logo", occasions: ["welcome", "appreciation", "dealer"], image: "powerbank" },
  { id: "tg-02", name: "Wireless Charging Pad", category: "Technology Gifts", description: "15W Qi charger with fabric top and LED indicator.", priceMin: 790, priceMax: 1190, moq: 25, customisable: true, customisation: "Printed or engraved logo", occasions: ["appreciation", "events"], image: "wirelessCharger", badge: "New" },
  { id: "tg-03", name: "True Wireless Earbuds", category: "Technology Gifts", description: "ENC mics, 30h total playback, branded charging case.", priceMin: 1490, priceMax: 2490, moq: 20, customisable: true, customisation: "Logo on case", occasions: ["appreciation", "client"], image: "earbuds" },
  { id: "tg-04", name: "Portable Bluetooth Speaker", category: "Technology Gifts", description: "IPX5 splash-proof, 12h playback, rich bass.", priceMin: 1890, priceMax: 3200, moq: 15, customisable: true, customisation: "Logo print on grille", occasions: ["appreciation", "dealer", "client"], image: "speakerJbl", featured: true },
  { id: "tg-05", name: "Tech Organiser Kit", category: "Technology Gifts", description: "Travel pouch with cable ties, charger slots and card pocket.", priceMin: 690, priceMax: 1090, moq: 30, customisable: true, customisation: "Woven label or emboss", occasions: ["welcome", "events"], image: "techPouch" },
  { id: "tg-06", name: "Over-Ear ANC Headphones", category: "Technology Gifts", description: "Active noise cancellation, 40h battery, foldable design.", priceMin: 3490, priceMax: 6200, moq: 10, customisable: true, customisation: "Engraved headband plate", occasions: ["client", "appreciation"], image: "headphones", badge: "Premium" },
];

/* ───────────── Marketing content ───────────── */
export const SERVICES = [
  { title: "Corporate Gifting", body: "Curated gifts for employees, clients, dealers and business partners.", icon: "Gift" as const },
  { title: "Custom Merchandise", body: "Personalised products featuring your logo, branding and messages.", icon: "Palette" as const },
  { title: "Bulk Gifting Solutions", body: "End-to-end management of large orders — sourcing to doorstep.", icon: "Boxes" as const },
];

export const STEPS = [
  { title: "Tell us your requirements", body: "Occasion, quantity, budget and timeline — a 2-minute brief." },
  { title: "Explore curated options", body: "Receive a shortlist matched to your brand and budget." },
  { title: "Customise your gifts", body: "Logos, names, packaging and notes — approved via digital proofs." },
  { title: "We source & deliver", body: "Our partner network handles production, QC and pan-India delivery." },
];

export const WHY = [
  { title: "Curated product selection", body: "Vetted products from trusted Indian manufacturers.", icon: "Sparkles" as const },
  { title: "Competitive bulk pricing", body: "Direct-from-source pricing that scales with volume.", icon: "BadgePercent" as const },
  { title: "Personalised branding", body: "Engraving, printing, foiling and bespoke packaging.", icon: "PenTool" as const },
  { title: "Flexible budgets", body: "Options from ₹99 to premium executive gifting.", icon: "Wallet" as const },
  { title: "Reliable fulfilment", body: "Quality checks and tracked delivery across India.", icon: "Truck" as const },
  { title: "Single point of contact", body: "One account manager from brief to delivery.", icon: "Headset" as const },
];

export const INDUSTRIES = [
  "IT & Technology", "Banking & Finance", "Healthcare", "Education", "Automobile",
  "Real Estate", "Hospitality", "Events & Agencies",
];

export const CUSTOMISATION_SERVICES = [
  { title: "Logo printing", body: "Screen, UV, pad and sublimation printing on bottles, bags and apparel.", icon: "Stamp" as const, image: "toteKraft" as ImageKey },
  { title: "Name personalisation", body: "Individual names on diaries, pens and bottles — no extra MOQ.", icon: "Signature" as const, image: "notebookPen" as ImageKey },
  { title: "Custom packaging", body: "Rigid boxes, sleeves, tissue and ribbons in your brand palette.", icon: "Package" as const, image: "tissueWrap" as ImageKey },
  { title: "Branded merchandise", body: "Apparel, drinkware and tech accessories made to brand guidelines.", icon: "Shirt" as const, image: "backpackRed" as ImageKey },
  { title: "Custom gift hampers", body: "Mix-and-match gourmet, wellness and lifestyle items into one box.", icon: "Gift" as const, image: "goldWrap" as ImageKey },
  { title: "Employee onboarding kits", body: "Welcome kits shipped directly to new joiners, office or home.", icon: "UserPlus" as const, image: "parcel" as ImageKey },
];
