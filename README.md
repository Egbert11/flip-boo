# flip-boo (Peekaboo Flip)

A kid-friendly English memory-match PWA designed for kindergarteners (around 3–5 years old), built for iPad Safari and HarmonyOS tablets.

## Features

- **4 Picture-Book Themes**: Vehicles, Animals, Fruits, Colors (32 words total, custom SVG illustrations)
- **3 Kid-Friendly Grid Sizes**: `2×2` (warm-up), `2×3` (recommended), `3×4` (challenge)
- **Zero-Frustration Loop**: Opening card preview, optional peek hint, gentle non-punitive feedback, and replayable pronunciation on every tap
- **Sticker Book Reward System**: Unlocks a surprise gift sticker after each round and persists progress in `localStorage`
- **Offline-Ready PWA**: Pre-generated `en-US-AnaNeural` MP3 pronunciations (`public/audio/`) + synthesized Web Audio SFX, precached via `vite-plugin-pwa`

## Local Development

```bash
npm install
npm run dev -- --host
```

Open the printed local network URL on an iPad in Safari to test touch interactions and audio.

## Quality Checks & Build

```bash
npm test
npm run lint
npm run build
```

Static production output is written to `dist/`.

## Adding New Vocabulary

1. Add word entries to `src/data/themes.ts` and SVG artwork to `src/components/WordIllustration.tsx`.
2. Regenerate MP3 files with Python (`edge-tts`):

```bash
pip install edge-tts
python scripts/generate-audio.py
```
