# Assumptions & open business decisions

## Assumptions made (change if wrong)
1. **Language:** Indonesian UI; nav = Beranda, Sewa, Titip Aset, Cara Kerja (per DESIGN_GUIDELINES). Hero headline is the Indonesian rendering of "Equip Your F&B Business, Without the Heavy Investment."
2. **Public browsing & guest requests:** no login needed to browse, submit a rental request, or register an asset (guest checkout is an open decision in DATABASE_SCHEMA §7).
3. **Demo catalogue:** 24 products in code, all marked demo (price, availability, condition). Prices are monthly IDR examples. Images are illustrations, not photos.
4. **Durations 1/3/6/12 months** are illustrative; 1–36 accepted by validation.
5. **Admin access:** interim shared access code (env) with signed cookie. No default value; admin stays closed if env is missing.
6. **Persistence:** without Supabase env the app stores records in `.data/store.json` (dev) or memory (serverless) and says so in the UI. Photos are NOT stored in this mode.
7. **Photos:** compressed in-browser to stay under ~4.4 MB total (serverless body limits); validated by magic bytes on the server.
8. Rate limiting is in-memory per instance (not sufficient against real abuse).

## Unresolved business decisions (do not invent; confirm before production)
Rental prices and billing rules; duration limits; deposit; delivery/pickup/installation fees; inspection window and mismatch resolution; cancellation/refund; late-return and damage charges; Titip Sewa revenue share and Titip Jual commission; settlement timing; repair/storage/maintenance responsibility; asset acceptance criteria; payment methods and verification; guest vs. account checkout; whether professional interior-design advice is offered (currently NOT claimed).

## Schema deviations from DATABASE_SCHEMA.md (see supabase/migrations/0001_init.sql, marked EXT)
`assets` gets `request_code`, `owner_name/email/whatsapp`; `rental_request_items` gets `product_slug/product_name` (catalogue is still in code); new `status_changes` audit table; DB check constraints enforce the owner-journey order and a trigger enforces the payment gate.
