import { promises as fs } from "node:fs";
import path from "node:path";
import type { AssetRecord, LogEntry, NewAsset, NewRental, RentalRecord, Store, StoreMode } from "./types";
import { makeCode } from "./types";

interface Data { rentals: RentalRecord[]; assets: AssetRecord[] }

const FILE = path.join(process.cwd(), ".data", "store.json");
const g = globalThis as unknown as { __fsMem?: Data; __fsFileOk?: boolean };

/**
 * Demo/dev persistence. Writes .data/store.json when the filesystem is writable
 * (local dev, a single VM). On read-only/serverless hosts it falls back to process memory,
 * which is NOT durable. Production must use the Supabase store.
 */
export class LocalStore implements Store {
  get mode(): StoreMode { return g.__fsFileOk === false ? "memory" : "file"; }

  private async read(): Promise<Data> {
    if (g.__fsFileOk !== false) {
      try {
        const raw = await fs.readFile(FILE, "utf8");
        g.__fsFileOk = true;
        return JSON.parse(raw) as Data;
      } catch (e) {
        if ((e as NodeJS.ErrnoException).code === "ENOENT") return g.__fsMem ?? { rentals: [], assets: [] };
        g.__fsFileOk = false;
      }
    }
    return (g.__fsMem ??= { rentals: [], assets: [] });
  }

  private async write(data: Data) {
    g.__fsMem = data;
    if (g.__fsFileOk === false) return;
    try {
      await fs.mkdir(path.dirname(FILE), { recursive: true });
      const tmp = `${FILE}.${process.pid}.tmp`;
      await fs.writeFile(tmp, JSON.stringify(data, null, 2));
      await fs.rename(tmp, FILE);
      g.__fsFileOk = true;
    } catch {
      g.__fsFileOk = false; // read-only filesystem: keep in memory
    }
  }

  async createRental(input: NewRental) {
    const data = await this.read();
    const now = new Date().toISOString();
    const rec: RentalRecord = {
      ...input, id: crypto.randomUUID(), code: makeCode("R"), createdAt: now, updatedAt: now, status: "submitted",
      log: [{ at: now, actor: "renter", action: "submitted" }],
    };
    data.rentals.unshift(rec);
    await this.write(data);
    return rec;
  }

  async createAsset(input: NewAsset, photos: { name: string; type: string; size: number }[]) {
    const data = await this.read();
    const now = new Date().toISOString();
    const rec: AssetRecord = {
      ...input, id: crypto.randomUUID(), code: makeCode("A"), createdAt: now, updatedAt: now,
      verificationStatus: "submitted", agreementStatus: "not_started", pickupStatus: "not_scheduled", listingStatus: "not_listed",
      inspectionNotes: "", ownerConsentForRepair: null,
      // Demo mode does not store image bytes; only metadata is recorded.
      photos: photos.map((p) => ({ name: p.name, type: p.type, size: p.size, stored: false })),
      log: [{ at: now, actor: "owner", action: "submitted" }],
    };
    data.assets.unshift(rec);
    await this.write(data);
    return rec;
  }

  async listRentals() { return (await this.read()).rentals; }
  async listAssets() { return (await this.read()).assets; }
  async getRental(id: string) { return (await this.read()).rentals.find((r) => r.id === id) ?? null; }
  async getAsset(id: string) { return (await this.read()).assets.find((r) => r.id === id) ?? null; }

  async updateRental(id: string, patch: Partial<Pick<RentalRecord, "status">>, log: LogEntry) {
    const data = await this.read();
    const rec = data.rentals.find((r) => r.id === id);
    if (!rec) return null;
    Object.assign(rec, patch, { updatedAt: log.at });
    rec.log.push(log);
    await this.write(data);
    return rec;
  }

  async updateAsset(id: string, patch: Partial<AssetRecord>, log: LogEntry) {
    const data = await this.read();
    const rec = data.assets.find((r) => r.id === id);
    if (!rec) return null;
    Object.assign(rec, patch, { updatedAt: log.at });
    if (log.note && ("verificationStatus" in patch)) rec.inspectionNotes = [rec.inspectionNotes, log.note].filter(Boolean).join("\n");
    rec.log.push(log);
    await this.write(data);
    return rec;
  }
}
