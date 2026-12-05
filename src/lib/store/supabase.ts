/* eslint-disable @typescript-eslint/no-explicit-any -- PostgREST rows are untyped until Supabase types are generated */
import "server-only";
import { createClient, type SupabaseClient } from "@supabase/supabase-js";
import type {
  AssetRecord, LogEntry, NewAsset, NewRental, PhotoMeta, PhotoUpload, RentalRecord, Store,
} from "./types";
import { makeCode } from "./types";

/**
 * Supabase-backed store (server only; uses the service-role key).
 * STATUS: written against supabase/migrations/0001_init.sql but NOT verified against a live project.
 */
export class SupabaseStore implements Store {
  readonly mode = "supabase" as const;
  private db: SupabaseClient;

  constructor(url: string, serviceKey: string) {
    this.db = createClient(url, serviceKey, { auth: { persistSession: false, autoRefreshToken: false } });
  }

  private async lookup(table: "business_types" | "categories", slug: string) {
    const { data } = await this.db.from(table).select("id").eq("slug", slug).maybeSingle();
    return (data?.id as string | undefined) ?? null;
  }

  private mapRental(r: Record<string, any>, items: Record<string, any>[], log: Record<string, any>[], bt: string): RentalRecord {
    return {
      id: r.id, code: r.request_code, createdAt: r.created_at, updatedAt: r.updated_at, status: r.status,
      customerName: r.customer_name, email: r.email, whatsapp: r.whatsapp_number, businessType: bt,
      deliveryAddress: r.delivery_address, notes: r.additional_notes ?? "", requestedStartDate: r.requested_start_date ?? "",
      items: items.map((i) => ({ slug: i.product_slug, name: i.product_name, quantity: i.quantity, durationMonths: i.rental_duration_value })),
      log: log.map((l) => ({ at: l.created_at, actor: l.actor, action: l.action, note: l.note ?? undefined, from: l.from_state?.status, to: l.to_state?.status })),
    };
  }

  private mapAsset(a: Record<string, any>, slugByCat: Record<string, string>, imgs: Record<string, any>[], log: Record<string, any>[]): AssetRecord {
    return {
      id: a.id, code: a.request_code, createdAt: a.created_at, updatedAt: a.updated_at,
      ownerName: a.owner_name, email: a.owner_email, whatsapp: a.owner_whatsapp, assetName: a.asset_name,
      category: slugByCat[a.category_id] ?? "", brand: a.brand ?? "", model: a.model ?? "",
      condition: a.condition_submitted, quantity: a.quantity, estimatedValue: a.estimated_value, description: a.description,
      preferredService: a.preferred_service, verificationStatus: a.verification_status, agreementStatus: a.agreement_status,
      pickupStatus: a.pickup_status, listingStatus: a.listing_status, inspectionNotes: a.inspection_notes ?? "",
      ownerConsentForRepair: a.owner_consent_for_repair,
      photos: imgs.map((i): PhotoMeta => ({ name: i.alt_text, size: 0, type: "", stored: true, path: i.storage_path })),
      log: log.map((l) => ({ at: l.created_at, actor: l.actor, action: l.action, note: l.note ?? undefined, from: l.from_state?.status, to: l.to_state?.status })),
    };
  }

  private async hydrateRentals(rows: Record<string, any>[]): Promise<RentalRecord[]> {
    if (!rows.length) return [];
    const ids = rows.map((r) => r.id);
    const [{ data: items }, { data: logs }, { data: bts }] = await Promise.all([
      this.db.from("rental_request_items").select("*").in("rental_request_id", ids),
      this.db.from("status_changes").select("*").eq("entity", "rental_request").in("entity_id", ids).order("created_at"),
      this.db.from("business_types").select("id, slug"),
    ]);
    const bt = Object.fromEntries((bts ?? []).map((b) => [b.id, b.slug]));
    return rows.map((r) => this.mapRental(r, (items ?? []).filter((i) => i.rental_request_id === r.id), (logs ?? []).filter((l) => l.entity_id === r.id), bt[r.business_type_id] ?? ""));
  }

  private async hydrateAssets(rows: Record<string, any>[]): Promise<AssetRecord[]> {
    if (!rows.length) return [];
    const ids = rows.map((r) => r.id);
    const [{ data: imgs }, { data: logs }, { data: cats }] = await Promise.all([
      this.db.from("asset_images").select("*").in("asset_id", ids).order("sort_order"),
      this.db.from("status_changes").select("*").eq("entity", "asset").in("entity_id", ids).order("created_at"),
      this.db.from("categories").select("id, slug"),
    ]);
    const cat = Object.fromEntries((cats ?? []).map((c) => [c.id, c.slug]));
    return rows.map((a) => this.mapAsset(a, cat, (imgs ?? []).filter((i) => i.asset_id === a.id), (logs ?? []).filter((l) => l.entity_id === a.id)));
  }

  private async audit(entity: "rental_request" | "asset", id: string, log: LogEntry, to: unknown) {
    await this.db.from("status_changes").insert({ entity, entity_id: id, action: log.action, note: log.note ?? null, actor: log.actor, from_state: log.from ? { status: log.from } : null, to_state: to });
  }

  async createRental(input: NewRental) {
    const code = makeCode("R");
    const business_type_id = await this.lookup("business_types", input.businessType);
    const { data, error } = await this.db.from("rental_requests").insert({
      request_code: code, customer_name: input.customerName, email: input.email, whatsapp_number: input.whatsapp,
      business_type_id, delivery_address: input.deliveryAddress, additional_notes: input.notes || null,
      requested_start_date: input.requestedStartDate || null,
    }).select("*").single();
    if (error || !data) throw new Error(`Supabase insert failed: ${error?.message}`);
    const { error: e2 } = await this.db.from("rental_request_items").insert(input.items.map((i) => ({
      rental_request_id: data.id, product_slug: i.slug, product_name: i.name, quantity: i.quantity, rental_duration_value: i.durationMonths, rental_duration_unit: "month",
    })));
    if (e2) { await this.db.from("rental_requests").delete().eq("id", data.id); throw new Error(`Supabase insert failed: ${e2.message}`); }
    const log: LogEntry = { at: data.created_at, actor: "renter", action: "submitted" };
    await this.audit("rental_request", data.id, log, { status: "submitted" });
    return (await this.hydrateRentals([data]))[0];
  }

  async createAsset(input: NewAsset, photos: PhotoUpload[]) {
    const code = makeCode("A");
    const category_id = await this.lookup("categories", input.category);
    const { data, error } = await this.db.from("assets").insert({
      request_code: code, owner_name: input.ownerName, owner_email: input.email, owner_whatsapp: input.whatsapp,
      asset_name: input.assetName, category_id, brand: input.brand || null, model: input.model || null,
      description: input.description, condition_submitted: input.condition, quantity: input.quantity,
      estimated_value: input.estimatedValue, preferred_service: input.preferredService,
    }).select("*").single();
    if (error || !data) throw new Error(`Supabase insert failed: ${error?.message}`);

    const rows: Record<string, unknown>[] = [];
    for (const [i, p] of photos.entries()) {
      const ext = p.type === "image/png" ? "png" : p.type === "image/webp" ? "webp" : "jpg";
      const storage_path = `${code}/${i + 1}.${ext}`; // server-generated name: never trust client file names
      const up = await this.db.storage.from("owner-asset-submissions").upload(storage_path, p.bytes, { contentType: p.type, upsert: false });
      if (up.error) { await this.db.from("assets").delete().eq("id", data.id); throw new Error(`Photo upload failed: ${up.error.message}`); }
      rows.push({ asset_id: data.id, storage_path, alt_text: p.name.slice(0, 120), sort_order: i });
    }
    if (rows.length) await this.db.from("asset_images").insert(rows);
    await this.audit("asset", data.id, { at: data.created_at, actor: "owner", action: "submitted" }, { status: "submitted" });
    return (await this.hydrateAssets([data]))[0];
  }

  async listRentals() {
    const { data } = await this.db.from("rental_requests").select("*").order("created_at", { ascending: false }).limit(200);
    return this.hydrateRentals(data ?? []);
  }
  async listAssets() {
    const { data } = await this.db.from("assets").select("*").order("created_at", { ascending: false }).limit(200);
    return this.hydrateAssets(data ?? []);
  }
  async getRental(id: string) {
    const { data } = await this.db.from("rental_requests").select("*").eq("id", id).maybeSingle();
    return data ? (await this.hydrateRentals([data]))[0] : null;
  }
  async getAsset(id: string) {
    const { data } = await this.db.from("assets").select("*").eq("id", id).maybeSingle();
    return data ? (await this.hydrateAssets([data]))[0] : null;
  }

  async updateRental(id: string, patch: Partial<Pick<RentalRecord, "status">>, log: LogEntry) {
    const { data, error } = await this.db.from("rental_requests").update({ ...patch, updated_at: log.at }).eq("id", id).select("*").maybeSingle();
    if (error || !data) return null;
    await this.audit("rental_request", id, log, patch);
    return (await this.hydrateRentals([data]))[0];
  }

  async updateAsset(id: string, patch: Partial<AssetRecord>, log: LogEntry) {
    const cols: Record<string, unknown> = { updated_at: log.at };
    if (patch.verificationStatus) cols.verification_status = patch.verificationStatus;
    if (patch.agreementStatus) cols.agreement_status = patch.agreementStatus;
    if (patch.pickupStatus) cols.pickup_status = patch.pickupStatus;
    if (patch.listingStatus) cols.listing_status = patch.listingStatus;
    if (patch.ownerConsentForRepair !== undefined) cols.owner_consent_for_repair = patch.ownerConsentForRepair;
    if (log.note && patch.verificationStatus) {
      const cur = await this.db.from("assets").select("inspection_notes").eq("id", id).maybeSingle();
      cols.inspection_notes = [cur.data?.inspection_notes, log.note].filter(Boolean).join("\n");
    }
    const { data, error } = await this.db.from("assets").update(cols).eq("id", id).select("*").maybeSingle();
    if (error || !data) return null;
    await this.audit("asset", id, log, patch);
    return (await this.hydrateAssets([data]))[0];
  }
}
