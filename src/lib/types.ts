export type CategorySlug =
  | "furnitur-komersial"
  | "peralatan-dapur-komersial"
  | "peralatan-minuman"
  | "peralatan-display";

export type BusinessTypeSlug = "coffee-shop" | "bakery" | "restoran" | "tenant-fnb";

export type Availability = "available" | "reserved" | "rented";

export type VisualKind =
  | "dining-table" | "chair" | "sofa" | "bar-stool" | "bar-counter"
  | "outdoor-set" | "cashier-counter" | "stove" | "fryer" | "oven"
  | "worktable" | "sink" | "hood" | "chiller" | "dishwasher"
  | "espresso" | "grinder" | "blender" | "icemaker" | "juicer"
  | "showcase" | "display-fridge" | "warmer" | "bread-rack";

export interface Category {
  slug: CategorySlug;
  name: string;
  description: string;
}

export interface BusinessType {
  slug: BusinessTypeSlug;
  name: string;
  description: string;
}

export interface Product {
  slug: string;
  name: string;
  categorySlug: CategorySlug;
  kind: VisualKind;
  shortDescription: string;
  description: string;
  specifications: { label: string; value: string }[];
  dimensions: { widthCm: number; depthCm: number; heightCm: number };
  material: string;
  condition: string;
  availability: Availability;
  /** Demo monthly rental price in IDR. Illustrative until pricing policy is confirmed. */
  demoMonthlyPrice: number;
  /** Everything in the catalogue is demo content until verified. */
  isDemo: true;
}

/** An item in the renter's "Daftar Sewa" (rental list). */
export interface RentalListItem {
  slug: string;
  quantity: number;
  durationMonths: number;
}
