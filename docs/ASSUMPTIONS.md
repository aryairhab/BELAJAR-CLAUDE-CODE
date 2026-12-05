# Assumptions & open business decisions

## Assumptions made (change if wrong)
1. **Language:** Indonesian UI; nav = Beranda, Sewa, Titip Barang, Cara Kerja (per DESIGN_GUIDELINES). Hero headline is the Indonesian rendering of "Equip Your F&B Business, Without the Heavy Investment."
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

## Pembaruan desain dan bahasa (redesain editorial)

- **Istilah:** UI memakai kata "barang", bukan "aset" (permintaan pengguna). Rute publik: `/titip-barang`. Rute dan nama variabel internal admin (`/admin/aset`, `assetName`) tidak berubah.
- **Nada bahasa:** halaman Titip Barang memakai bahasa percakapan yang hangat. Aturan bisnis tetap: pengajuan bukan penerimaan; tidak ada penjemputan sebelum inspeksi dan perjanjian; bagi hasil, komisi, perawatan, dan penyimpanan disepakati tertulis (tidak ditetapkan di situs).
- **Desain:** tema gelap editorial. Tipografi besar (`.display`, `.h-section`, `.h-page`), bingkai membulat, kolam cahaya oranye, gerak muncul saat scroll (menghormati `prefers-reduced-motion`). Label kecil di atas judul (eyebrow) tidak dipakai.
- **Foto:** foto produk dibuat pengguna (GPT) dan foto hero CC BY 2.0 (lihat `docs/PHOTO_CREDITS.md`); semua tetap berlabel demo. Beberapa foto beresolusi rendah dan perlu diganti bila ada versi lebih tajam.
- **Hasil `impeccable detect`:** temuan kartu bersarang, marquee, ukuran judul, teks kecil, dan kontras sudah diperbaiki. Yang tersisa sengaja dipertahankan: cahaya oranye pada latar (permintaan pengguna: latar tidak boleh polos hitam).
