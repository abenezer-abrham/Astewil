# አስተውል (Astewil) — Ethiopian Children's Weather Learning Game

An Amharic-first, mobile-friendly interactive educational web app helping Ethiopian children learn how to dress appropriately across **4 weather phases** using Habesha-inspired layered SVG artwork.

## Features
- **2 Simple Tabs:** **`ጨዋታ` (Games)** and **`ትምህርት` (Learning)** — focused, clean, phone-first layout (`max-width: 440px` centered on desktop, full width on phones).
- **4 Seasonal Weather Phases:**
  1. **ብርድ (8°C)** — Cold misty Entoto highlands with frost particles and frosted roofs (`ሹራብ`, `ኮፍያ`, `ቦት`, `ጋቢ`)
  2. **ዝናብ (14°C)** — Rainy *Kiremt* street with animated rain and puddles (`ካፖርት`, `የዝናብ ቦት`, `ጃንጥላ`, `ሹራብ`)
  3. **ነፋስ (16°C)** — Breezy *Bega* terraced hills with animated wind ribbons (`ረጅም ሸሚዝ`, `ስካርፍ`, `ጫማ`, `ካፕ`)
  4. **ፀሐይ (28°C)** — Sunny Ethiopian neighborhood (`ቲሸርት`, `ባርኔጣ`, `ሳንዳል`, `መነጽር`)
- **Habesha-Inspired Layered SVG Wardrobe:** Hand-woven *shemma* cotton textures, geometric *tibeb* diamond borders, traditional fringed *Gabi* and scarf, braided *sefed*-style sun hat, leather sandals, and two switchable characters (**ሰላም** and **ዳዊት**) with natural Amharic phrasing.
- **Click & Keyboard Controls:** Tap/click cards or press keys **`1`–`6`** to toggle clothing, **arrow keys** to move through the `3 × 2` grid, **`Enter`** to advance when a phase is complete, and **`R`** to reset.
- **Audio Feedback:** Synthesized Web Audio chimes with mute toggle and `prefers-reduced-motion` support.

## Run Locally
```bash
npm install
npm run dev
```

## Production Build
```bash
npm run build
npm run preview
```

## Project Structure
- `src/components/ClothingGamePage.tsx` — 4-phase Amharic clothing game & keyboard navigation
- `src/components/LearningPage.tsx` — 4 matching visual mini-lessons linking straight into each game phase
- `src/components/CharacterSvg.tsx` — Layered character rig + Habesha *tibeb* clothing renderer & card thumbnails
- `src/components/EnvironmentScene.tsx` — Animated Ethiopian SVG outdoor landscapes
- `src/components/ThermometerWidget.tsx` — Color-coded animated thermometer
- `src/components/Navbar.tsx` & `src/components/AdeyLogo.tsx` — Minimal 2-tab header & logo
- `src/utils/sound.ts` — Web Audio feedback cues
