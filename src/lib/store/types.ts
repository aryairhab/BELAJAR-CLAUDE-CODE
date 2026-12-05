import type { AgreementStatus, ListingStatus, PickupStatus, RentalStatus, Verification } from "../workflow";

export interface LogEntry {
  at: string;
  actor: string;
  action: string;
  note?: string;
  from?: string;
  to?: string;
}

export interface RentalRecord {
  id: string;
  code: string;
  createdAt: string;
  updatedAt: string;
  status: RentalStatus;
  customerName: string;
  email: string;
  whatsapp: string;
  businessType: string;
  deliveryAddress: string;
  notes: string;
  requestedStartDate: string;
  items: { slug: string; name: string; quantity: number; durationMonths: number }[];
  log: LogEntry[];
}

export interface PhotoMeta { name: string; size: number; type: string; stored: boolean; path?: string }

export interface AssetRecord {
  id: string;
  code: string;
  createdAt: string;
  updatedAt: string;
  ownerName: string;
  email: string;
  whatsapp: string;
  assetName: string;
  category: string;
  brand: string;
  model: string;
  condition: string;
  quantity: number;
  estimatedValue: number | null;
  description: string;
  preferredService: "titip_sewa" | "titip_jual";
  verificationStatus: Verification;
  agreementStatus: AgreementStatus;
  pickupStatus: PickupStatus;
  listingStatus: ListingStatus;
  inspectionNotes: string;
  ownerConsentForRepair: boolean | null;
  photos: PhotoMeta[];
  log: LogEntry[];
}

export type NewRental = Omit<RentalRecord, "id" | "code" | "createdAt" | "updatedAt" | "status" | "log">;
export type NewAsset = Omit<AssetRecord,
  "id" | "code" | "createdAt" | "updatedAt" | "verificationStatus" | "agreementStatus" | "pickupStatus" |
  "listingStatus" | "inspectionNotes" | "ownerConsentForRepair" | "log" | "photos">;

export interface PhotoUpload { name: string; type: string; size: number; bytes: Uint8Array }

export type StoreMode = "supabase" | "file" | "memory";

export interface Store {
  readonly mode: StoreMode;
  createRental(input: NewRental): Promise<RentalRecord>;
  createAsset(input: NewAsset, photos: PhotoUpload[]): Promise<AssetRecord>;
  listRentals(): Promise<RentalRecord[]>;
  listAssets(): Promise<AssetRecord[]>;
  getRental(id: string): Promise<RentalRecord | null>;
  getAsset(id: string): Promise<AssetRecord | null>;
  updateRental(id: string, patch: Partial<Pick<RentalRecord, "status">>, log: LogEntry): Promise<RentalRecord | null>;
  updateAsset(id: string, patch: Partial<Pick<AssetRecord, "verificationStatus" | "agreementStatus" | "pickupStatus" | "listingStatus" | "inspectionNotes" | "ownerConsentForRepair">>, log: LogEntry): Promise<AssetRecord | null>;
}

const CODE_CHARS = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789"; // no 0/O/1/I
export function makeCode(prefix: "R" | "A", now = new Date()): string {
  const d = now.toISOString().slice(0, 10).replaceAll("-", "");
  const bytes = crypto.getRandomValues(new Uint8Array(5));
  const rand = Array.from(bytes, (b) => CODE_CHARS[b % CODE_CHARS.length]).join("");
  return `FS-${prefix}-${d}-${rand}`;
}
