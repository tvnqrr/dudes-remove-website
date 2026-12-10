export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "https://dudes-remove-website.vercel.app").replace(/\/$/, "");

export const BRAND = {
  name: "Dudes Remove",
  handle: "@dudesremove",
  phone: "289-670-1700",
  tel: "tel:+12896701700",
  sms: "sms:+12896701700",
  tiktok: "https://www.tiktok.com/@dudesremove",
  instagram: "https://www.instagram.com/dudesremove/",
  /** Not public on TikTok/Instagram yet. Set NEXT_PUBLIC_SERVICE_AREA (e.g. "Hamilton & Niagara") to replace the badge. */
  area: process.env.NEXT_PUBLIC_SERVICE_AREA || "",
};

export const TITLE = "Dudes Remove · Junk Hauling Made Simple · 289-670-1700";
export const DESCRIPTION =
  "Got something funky? We can remove that junky. Furniture & appliances, household junk, yard waste, renovation debris and office clean-outs. Build your load and text 289-670-1700.";

export type ServiceId = "furniture" | "household" | "yard" | "reno" | "office";

export const SERVICES: { id: ServiceId; name: string; short: string; body: string; items: string[] }[] = [
  {
    id: "furniture",
    name: "Furniture & Appliances",
    short: "Furniture",
    body: "Couches, mattresses, dressers, fridges, washers and BBQs. The heavy stuff, lifted and loaded for you.",
    items: ["Couches", "Mattresses", "Fridges", "Washers"],
  },
  {
    id: "household",
    name: "Household Junk",
    short: "Household",
    body: "Garage, basement and attic clean-outs. Boxes, bags, toys and clutter: point at it and it's gone.",
    items: ["Garages", "Basements", "Boxes & bags"],
  },
  {
    id: "yard",
    name: "Yard Waste",
    short: "Yard",
    body: "Branches, brush, old fencing, broken patio sets and the pile from your spring or fall clean-up.",
    items: ["Branches", "Fencing", "Patio sets"],
  },
  {
    id: "reno",
    name: "Renovation Debris",
    short: "Reno",
    body: "Drywall, flooring, cabinets, tile, doors and the leftovers once the reno is done.",
    items: ["Drywall", "Flooring", "Cabinets"],
  },
  {
    id: "office",
    name: "Office & Commercial",
    short: "Office",
    body: "Desks, chairs, filing cabinets, old electronics and full office or retail clear-outs.",
    items: ["Desks", "Chairs", "Filing cabinets"],
  },
];

export type LoadId = "single" | "quarter" | "half" | "threeq" | "full";

export const LOADS: { id: LoadId; name: string; frac: string; fill: number; fits: string }[] = [
  { id: "single", name: "Small / Single Items", frac: "1/8", fill: 0.14, fits: "A couch, a mattress or a few bags" },
  { id: "quarter", name: "Quarter Load", frac: "1/4", fill: 0.27, fits: "One small room or a garage corner" },
  { id: "half", name: "Half Load", frac: "1/2", fill: 0.5, fits: "A basement corner or a small reno" },
  { id: "threeq", name: "Three-Quarter Load", frac: "3/4", fill: 0.75, fits: "A full garage or several rooms" },
  { id: "full", name: "Full Load", frac: "FULL", fill: 1, fits: "A whole-home or office clear-out" },
];
