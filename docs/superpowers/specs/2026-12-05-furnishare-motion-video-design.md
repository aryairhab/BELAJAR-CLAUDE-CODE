# FURNISHARE Motion Graphic Video: Design

Status: **waiting for user approval** (no video code written yet).

## Intent and why
A ~70 second motion-graphic video that introduces FURNISHARE as an innovation and shows the website we built as the solution. It is for an academic (Pancasila course) innovation assignment, non-commercial. It should feel premium and fast: tight beats, cinematic camera, music, sound effects and a human-sounding narration. It must prove the website is real, so it shows the actual site.

## Goals
- Explain the problem, the idea, the renter journey and the owner (Titip Barang) journey in plain terms.
- Fast pacing: cuts land on music beats (120 BPM, one cut or camera hit every 2 beats = 1 s, scene changes on bar lines = 2 s).
- A different signature camera move per scene (see storyboard), not repeated zooms.
- Brand: Electric Orange #FF7900, Obsidian #17191B, Soft White #F1EEE7; Montserrat; same dark editorial look as the site.
- Output: 1920x1080, 30 fps, H.264 MP4 with audio, plus the Remotion source in `video/`.

## Non-goals / anti-goals
- No invented statistics, testimonials, partner logos, prices or business terms (deposit, commission, fees stay unmentioned).
- No claim of a payment gateway, WhatsApp automation or live database. Say "prototype" and "demo content".
- No copyrighted music or footage. No real people on screen.
- The video does not ship inside the website: `video/` is a separate package, excluded from the Next.js typecheck and build.

## Decisions made together
- Tool: Remotion.
- Narration: English, Edge TTS voice **en-US-AndrewNeural**, rate +8%. Brand is spoken from the text "Furni Share" (user-approved pronunciation). Screen text keeps "FURNISHARE".
- On-screen subtitles in **Bahasa Indonesia** (my proposal, so Indonesian viewers follow along; easy to remove).
- Approach **C (hybrid)**: kinetic typography and product photos for the story, sharp real screenshots of the site placed on 3D device screens for the demo.

## Approaches considered
- A. Screen recordings only: real, but flat and limited camera freedom. Rejected as the whole video.
- B. Rebuild the whole UI as animated components: most flexible, most work, risk of drifting from the real site. Rejected as the whole video.
- **C. Hybrid (chosen by user):** best mix of cinematic and credible.

## Storyboard (target; final scene lengths come from the measured narration audio)
| # | Scene | Narration (EN) | Subtitle (ID) | Camera / motion |
|---|-------|----------------|---------------|-----------------|
| 1 | Problem | "Opening a cafe, a bakery or a restaurant takes more than a good idea. Tables, chairs, ovens, espresso machines. The equipment alone can cost a fortune." | Membuka kafe, toko roti, atau restoran butuh lebih dari sekadar ide. Meja, kursi, oven, mesin espresso. Peralatannya saja bisa sangat mahal. | Macro push-in through the espresso photo, rack focus onto giant headline |
| 2 | Idle | "Meanwhile, perfectly good furniture and equipment sit unused." | Sementara itu, furnitur dan peralatan yang masih bagus menganggur tak terpakai. | Dutch-angle slow drift over dimmed product photos, one lights up orange |
| 3 | Reveal | "Meet Furni Share. One platform connecting businesses that need equipment with owners who have it." | Kenalkan FURNISHARE. Satu platform yang mempertemukan bisnis yang butuh peralatan dengan pemilik yang punya. | Whip-pan into logo, match-cut zoom through the F |
| 4 | Business needs | "Pick your business type, coffee shop, bakery, restaurant or tenant, for recommendations. Or browse the full catalog." | Pilih jenis bisnis Anda untuk mendapat rekomendasi, atau jelajahi seluruh katalog. | 3D laptop screen with the homepage, orbit left to right |
| 5 | Catalog | "Choose your products, quantity and how long you need them." | Pilih produk, jumlah, dan berapa lama Anda membutuhkannya. | Vertical crane down the catalog, product cards parallax |
| 6 | Request | "Send a request. No payment yet. Our team confirms availability with you on WhatsApp." | Kirim permintaan. Belum ada pembayaran. Tim kami mengonfirmasi ketersediaan lewat WhatsApp. | Phone screen (form) flies in, tilt-shift focus pull to the "no payment" note |
| 7 | Delivery | "Delivered, inspected, approved. You pay only after you approve the condition." | Diantar, diperiksa, disetujui. Anda membayar hanya setelah menyetujui kondisinya. | Overhead top-down snap to a 4-step timeline, pay step unlocks last |
| 8 | Owner | "Got idle equipment? Consign it. We verify, inspect in person and agree on terms before anything is picked up." | Punya peralatan menganggur? Titipkan. Kami verifikasi, periksa langsung, dan sepakati syaratnya sebelum apa pun dijemput. | Orbit around the Titip Barang form on a tilted screen, steps light up in order |
| 9 | Close | "Furni Share. Rent smarter. Share more." | FURNISHARE. Sewa lebih cerdas. Berbagi lebih banyak. | Pull-back crane to the full site, logo lockup, URL, "prototype, demo content" note |

Open item (user decides): optional closing line tying to the course theme (for example mutual help, gotong royong). It is a proposal, not included unless approved.

## Sound
- Narration: one Edge TTS file per scene; scene length = measured audio length + padding, snapped up to the next beat.
- SFX: generated by script (whoosh, hit, riser, tick, soft UI click, unlock chime), original and royalty-free, placed on cuts and camera hits.
- BGM: preferred is the user's own Suno instrumental (120 BPM, about 75 s, no vocals) dropped in `video/public/audio/bgm.mp3`. Fallback, used until then: a synthesized 120 BPM electronic track. Music ducks under narration.
- Final mix: narration clear on top, loudness around -14 LUFS.

## Technical plan (builder's calls)
- `video/` Remotion project (own package.json), React + TypeScript, Montserrat via local font file.
- 3D camera with CSS 3D transforms and one shared camera component driven by per-scene keyframes (no WebGL dependency).
- Site screenshots captured with Playwright from the production build at 2x, stored in `video/public/shots/`. Product photos reuse `public/images/products/`.
- Chrome: use the preinstalled Chromium (`/opt/pw-browsers`) through Remotion's `browserExecutable`, since Remotion's own browser download host is not reachable here.
- Render at concurrency 3 to 4. Expect several minutes. Check by rendering stills of every scene first, then the full video.
- Exclude `video/` from the root `tsconfig.json` and keep it out of the Vercel build.

## Risks
- Edge TTS is an unofficial route and could stop working; mitigation: all narration is generated once and committed as audio files.
- Sandbox cannot play audio: I verify timing and levels with ffmpeg measurements and frame stills; the user must listen to the final mix.
- Photo softness (known) may show on large screens; keep photos inside frames and under motion.

## Left to the builder
Exact easing curves, particle/line accents, type sizes, SFX synthesis details, and subtitle styling, within the brand rules above.
