/**
 * DEMONSTRATION DATA for the internal dashboard.
 * All companies, people and numbers are fictional and exist only to show
 * how GiftFlow would operate. Replace with database queries later.
 */
import type { Category } from "./catalog";

export const ORDER_STAGES = [
  "Enquiry received",
  "Quotation sent",
  "Awaiting confirmation",
  "Payment received",
  "Sourcing",
  "Customisation",
  "Dispatched",
  "Delivered",
] as const;
export type OrderStage = (typeof ORDER_STAGES)[number];

export type SupplierStatus = "Active" | "Onboarding" | "Paused";

export interface Supplier {
  id: string;
  name: string;
  city: string;
  category: Category;
  contactName: string;
  phone: string;
  email: string;
  wholesaleNote: string;
  moq: number;
  leadTimeDays: number;
  status: SupplierStatus;
  rating: number;
}

export interface Customer {
  id: string;
  company: string;
  industry: string;
  city: string;
  contactName: string;
  designation: string;
  email: string;
  phone: string;
  since: string;
}

export interface Order {
  id: string;
  customerId: string;
  title: string;
  occasion: string;
  units: number;
  stage: OrderStage;
  orderDate: string;
  deliveryDate: string;
  value: number; // selling value excl. GST
  procurement: number;
  customisation: number;
  delivery: number;
}

export interface QuoteItem {
  productId: string;
  name: string;
  qty: number;
  supplierCost: number; // per unit
  customisationCost: number; // per unit
  marginPct: number;
}

export interface Quotation {
  id: string;
  customerId: string;
  title: string;
  date: string;
  validTill: string;
  status: "Draft" | "Sent" | "Accepted" | "Expired";
  items: QuoteItem[];
  deliveryCharge: number;
  notes: string;
}

export interface DemoEnquiry {
  id: string;
  customerId: string;
  date: string;
  occasion: string;
  units: number;
  budget: string;
  status: "New" | "Contacted" | "Quoted" | "Closed";
}

export const SUPPLIERS: Supplier[] = [
  { id: "SUP-01", name: "Saurashtra Steelware Co.", city: "Rajkot", category: "Corporate Merchandise", contactName: "Hitesh Patel", phone: "+91 98XXX X1021", email: "sales@saurashtra-steel.example", wholesaleNote: "₹265 – ₹410 / bottle", moq: 100, leadTimeDays: 10, status: "Active", rating: 4.7 },
  { id: "SUP-02", name: "Paperleaf Stationers", city: "Sivakasi", category: "Employee Welcome Kits", contactName: "Lakshmi Narayanan", phone: "+91 97XXX X4410", email: "orders@paperleaf.example", wholesaleNote: "₹140 – ₹290 / diary", moq: 200, leadTimeDays: 12, status: "Active", rating: 4.5 },
  { id: "SUP-03", name: "Kanpur Leathercraft", city: "Kanpur", category: "Premium Gifts", contactName: "Imran Qureshi", phone: "+91 99XXX X7832", email: "b2b@kanpurleather.example", wholesaleNote: "₹1,450 – ₹2,100 / set", moq: 25, leadTimeDays: 18, status: "Active", rating: 4.8 },
  { id: "SUP-04", name: "Nutmeg & Co. Gourmet", city: "Mumbai", category: "Festive Hampers", contactName: "Rhea D'Souza", phone: "+91 98XXX X2290", email: "corporate@nutmeg.example", wholesaleNote: "₹620 – ₹1,800 / hamper", moq: 25, leadTimeDays: 7, status: "Active", rating: 4.6 },
  { id: "SUP-05", name: "VoltEdge Electronics", city: "Noida", category: "Technology Gifts", contactName: "Ankit Sharma", phone: "+91 96XXX X5521", email: "bulk@voltedge.example", wholesaleNote: "₹690 – ₹2,300 / unit", moq: 50, leadTimeDays: 14, status: "Active", rating: 4.3 },
  { id: "SUP-06", name: "Jaipur Woodworks", city: "Jaipur", category: "Premium Gifts", contactName: "Meera Rathore", phone: "+91 94XXX X6618", email: "hello@jaipurwood.example", wholesaleNote: "₹1,700 – ₹3,200 / box", moq: 20, leadTimeDays: 21, status: "Onboarding", rating: 4.4 },
  { id: "SUP-07", name: "PrintPro Branding Studio", city: "Bengaluru", category: "Corporate Merchandise", contactName: "Karthik Rao", phone: "+91 90XXX X3307", email: "jobs@printpro.example", wholesaleNote: "₹12 – ₹65 / print", moq: 50, leadTimeDays: 4, status: "Active", rating: 4.9 },
  { id: "SUP-08", name: "Tiruppur Textile Mills", city: "Tiruppur", category: "Corporate Merchandise", contactName: "Senthil Kumar", phone: "+91 93XXX X8890", email: "export@tiruppurtex.example", wholesaleNote: "₹95 – ₹180 / tote", moq: 300, leadTimeDays: 15, status: "Paused", rating: 3.9 },
];

export const CUSTOMERS: Customer[] = [
  { id: "CUS-01", company: "Northwind Infotech Pvt. Ltd.", industry: "IT & Technology", city: "Bengaluru", contactName: "Sneha Iyer", designation: "HR Business Partner", email: "sneha.iyer@northwind.example", phone: "+91 98XXX X1188", since: "2026-07-04" },
  { id: "CUS-02", company: "Meridian Co-operative Bank", industry: "Banking & Finance", city: "Pune", contactName: "Rajesh Kulkarni", designation: "Head – Administration", email: "r.kulkarni@meridianbank.example", phone: "+91 97XXX X2245", since: "2026-08-12" },
  { id: "CUS-03", company: "Sunrise Multispeciality Hospital", industry: "Healthcare", city: "Hyderabad", contactName: "Dr. Kavya Reddy", designation: "Director – Operations", email: "kavya@sunrisehospital.example", phone: "+91 99XXX X3302", since: "2026-09-01" },
  { id: "CUS-04", company: "Velocity Motors (Dealer)", industry: "Automobile", city: "Chennai", contactName: "Arjun Menon", designation: "Marketing Manager", email: "arjun@velocitymotors.example", phone: "+91 96XXX X4471", since: "2026-09-18" },
  { id: "CUS-05", company: "Greenfield Realty", industry: "Real Estate", city: "Gurugram", contactName: "Nikhil Bansal", designation: "VP – Sales", email: "nikhil@greenfieldrealty.example", phone: "+91 95XXX X5560", since: "2026-10-02" },
  { id: "CUS-06", company: "The Lotus Grand Hotel", industry: "Hospitality", city: "Kochi", contactName: "Anita Thomas", designation: "General Manager", email: "gm@lotusgrand.example", phone: "+91 94XXX X6634", since: "2026-10-20" },
  { id: "CUS-07", company: "Brightpath International School", industry: "Education", city: "Ahmedabad", contactName: "Farah Shaikh", designation: "Principal's Office", email: "office@brightpath.example", phone: "+91 93XXX X7712", since: "2026-11-05" },
  { id: "CUS-08", company: "Spotlight Events & Co.", industry: "Events & Agencies", city: "Mumbai", contactName: "Karan Malhotra", designation: "Founder", email: "karan@spotlightevents.example", phone: "+91 92XXX X8890", since: "2026-11-21" },
];

export const ORDERS: Order[] = [
  { id: "ORD-1001", customerId: "CUS-01", title: "New-joiner welcome kits (Q3)", occasion: "Employee Welcome Kits", units: 180, stage: "Delivered", orderDate: "2026-07-10", deliveryDate: "2026-07-28", value: 342000, procurement: 214000, customisation: 27000, delivery: 9800 },
  { id: "ORD-1002", customerId: "CUS-02", title: "Branch manager appreciation sets", occasion: "Employee Appreciation", units: 60, stage: "Delivered", orderDate: "2026-08-18", deliveryDate: "2026-09-05", value: 168000, procurement: 103500, customisation: 9600, delivery: 4200 },
  { id: "ORD-1003", customerId: "CUS-03", title: "Doctors' Day gift boxes", occasion: "Employee Appreciation", units: 120, stage: "Delivered", orderDate: "2026-09-04", deliveryDate: "2026-09-20", value: 198000, procurement: 124000, customisation: 14400, delivery: 5600 },
  { id: "ORD-1004", customerId: "CUS-04", title: "Dealer meet delegate kits", occasion: "Dealer & Partner Gifting", units: 250, stage: "Delivered", orderDate: "2026-09-22", deliveryDate: "2026-10-10", value: 412500, procurement: 262000, customisation: 30000, delivery: 15400 },
  { id: "ORD-1005", customerId: "CUS-05", title: "Diwali client hampers", occasion: "Festivals & Celebrations", units: 150, stage: "Delivered", orderDate: "2026-10-05", deliveryDate: "2026-10-28", value: 487500, procurement: 318000, customisation: 22500, delivery: 12600 },
  { id: "ORD-1006", customerId: "CUS-01", title: "Diwali employee hampers", occasion: "Festivals & Celebrations", units: 420, stage: "Delivered", orderDate: "2026-10-08", deliveryDate: "2026-10-30", value: 546000, procurement: 352000, customisation: 37800, delivery: 21000 },
  { id: "ORD-1007", customerId: "CUS-06", title: "Guest loyalty amenity boxes", occasion: "Client Appreciation", units: 90, stage: "Dispatched", orderDate: "2026-11-24", deliveryDate: "2026-12-19", value: 144000, procurement: 88200, customisation: 9900, delivery: 5100 },
  { id: "ORD-1008", customerId: "CUS-02", title: "2027 diaries & calendars", occasion: "Festivals & Celebrations", units: 600, stage: "Customisation", orderDate: "2026-11-28", deliveryDate: "2026-12-26", value: 288000, procurement: 168000, customisation: 42000, delivery: 13200 },
  { id: "ORD-1009", customerId: "CUS-07", title: "Annual day staff gifts", occasion: "Employee Appreciation", units: 85, stage: "Sourcing", orderDate: "2026-12-04", deliveryDate: "2026-12-30", value: 93500, procurement: 56000, customisation: 6800, delivery: 3400 },
  { id: "ORD-1010", customerId: "CUS-08", title: "Product launch event kits", occasion: "Corporate Events", units: 300, stage: "Payment received", orderDate: "2026-12-09", deliveryDate: "2027-01-12", value: 375000, procurement: 231000, customisation: 30000, delivery: 14500 },
  { id: "ORD-1011", customerId: "CUS-04", title: "New Year dealer hampers", occasion: "Dealer & Partner Gifting", units: 200, stage: "Awaiting confirmation", orderDate: "2026-12-12", deliveryDate: "2027-01-05", value: 318000, procurement: 202000, customisation: 18000, delivery: 11000 },
  { id: "ORD-1012", customerId: "CUS-03", title: "Nursing staff welcome kits", occasion: "Employee Welcome Kits", units: 140, stage: "Quotation sent", orderDate: "2026-12-14", deliveryDate: "2027-01-20", value: 231000, procurement: 145000, customisation: 16800, delivery: 7000 },
];

export const QUOTATIONS: Quotation[] = [
  {
    id: "QT-2026-041", customerId: "CUS-03", title: "Nursing staff welcome kits", date: "2026-12-14", validTill: "2026-12-28", status: "Sent", deliveryCharge: 7000, notes: "Logo debossing on diary; name personalisation on bottle.",
    items: [
      { productId: "wk-01", name: "Day One Welcome Box", qty: 140, supplierCost: 980, customisationCost: 90, marginPct: 32 },
      { productId: "cm-01", name: "Insulated Steel Bottle · 750 ml", qty: 140, supplierCost: 310, customisationCost: 30, marginPct: 30 },
    ],
  },
  {
    id: "QT-2026-042", customerId: "CUS-04", title: "New Year dealer hampers", date: "2026-12-12", validTill: "2026-12-26", status: "Sent", deliveryCharge: 11000, notes: "Delivery to 18 dealer locations across Tamil Nadu.",
    items: [
      { productId: "fh-02", name: "Premium Dry Fruit Box", qty: 200, supplierCost: 1010, customisationCost: 60, marginPct: 30 },
      { productId: "cm-06", name: "Matte Ceramic Coffee Mug", qty: 200, supplierCost: 120, customisationCost: 30, marginPct: 35 },
    ],
  },
  {
    id: "QT-2026-043", customerId: "CUS-08", title: "Product launch event kits", date: "2026-12-06", validTill: "2026-12-20", status: "Accepted", deliveryCharge: 14500, notes: "",
    items: [
      { productId: "cm-05", name: "Kraft Canvas Tote", qty: 300, supplierCost: 120, customisationCost: 25, marginPct: 38 },
      { productId: "tg-05", name: "Tech Organiser Kit", qty: 300, supplierCost: 470, customisationCost: 40, marginPct: 32 },
      { productId: "cm-02", name: "Personalised Hardbound Notebook", qty: 300, supplierCost: 180, customisationCost: 35, marginPct: 35 },
    ],
  },
  {
    id: "QT-2026-044", customerId: "CUS-05", title: "Q1 site-visit client gifts", date: "2026-12-15", validTill: "2026-12-29", status: "Draft", deliveryCharge: 4000, notes: "Awaiting final headcount.",
    items: [{ productId: "pg-01", name: "Executive Gift Set", qty: 80, supplierCost: 1480, customisationCost: 110, marginPct: 30 }],
  },
];

export const DEMO_ENQUIRIES: DemoEnquiry[] = [
  { id: "ENQ-D101", customerId: "CUS-05", date: "2026-12-15", occasion: "Client Appreciation", units: 80, budget: "₹1,000 – ₹2,500", status: "Quoted" },
  { id: "ENQ-D102", customerId: "CUS-06", date: "2026-12-13", occasion: "Festivals & Celebrations", units: 120, budget: "₹500 – ₹1,000", status: "Contacted" },
  { id: "ENQ-D103", customerId: "CUS-07", date: "2026-12-11", occasion: "Corporate Events", units: 400, budget: "Under ₹500", status: "New" },
  { id: "ENQ-D104", customerId: "CUS-03", date: "2026-12-10", occasion: "Employee Welcome Kits", units: 140, budget: "₹1,000 – ₹2,500", status: "Quoted" },
  { id: "ENQ-D105", customerId: "CUS-04", date: "2026-12-08", occasion: "Dealer & Partner Gifting", units: 200, budget: "₹1,000 – ₹2,500", status: "Quoted" },
  { id: "ENQ-D106", customerId: "CUS-08", date: "2026-12-02", occasion: "Corporate Events", units: 300, budget: "₹1,000 – ₹2,500", status: "Closed" },
  { id: "ENQ-D107", customerId: "CUS-01", date: "2026-11-27", occasion: "Employee Welcome Kits", units: 220, budget: "₹1,000 – ₹2,500", status: "Contacted" },
];

/* ───────────── Quotation maths (shared by builder & print view) ───────────── */
export const unitPrice = (i: QuoteItem) => Math.round((i.supplierCost + i.customisationCost) * (1 + i.marginPct / 100));
export function quoteTotals(q: Pick<Quotation, "items" | "deliveryCharge">) {
  const cost = q.items.reduce((s, i) => s + (i.supplierCost + i.customisationCost) * i.qty, 0);
  const subtotal = q.items.reduce((s, i) => s + unitPrice(i) * i.qty, 0);
  const profit = subtotal - cost;
  const gst = Math.round((subtotal + q.deliveryCharge) * 0.18);
  return { cost, subtotal, profit, marginPct: subtotal ? (profit / subtotal) * 100 : 0, gst, grandTotal: subtotal + q.deliveryCharge + gst };
}
