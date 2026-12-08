# flip-boo (Flip-Boo · 幼儿园到高中英语分级学)

A kid-friendly to K12 English learning PWA built for iPad Safari and HarmonyOS tablets, expanding from picture-book memory games to Ministry of Education (教育部新课标) graded vocabulary.

## Features

- **Kindergarten (Pre-K, 100 Words)**: 12 illustrated themes (Vehicles, Animals, Fruits, Colors, Numbers, Body, Food & Drinks, Family, Nature, Shapes, Toys & Clothes, Actions) with custom SVG artwork, 3D card-flip matching, and a 100-slot Sticker Book
- **K12 Stages (Grades 1–12, MOE Curriculum Standard)**: Primary (Grades 1–6), Middle (Grades 7–9), and High School (Grades 10–12) loaded lazily from `public/vocab/catalog.json` and `public/vocab/units/*.json`
- **3 K12 Study Modes**: English ↔ Chinese Card Match, Flashcards Preview (phonetics, POS, Chinese meaning, example sentence), and Listen & Choose Quiz
- **Review Book (生词本) & Parent Lock**: Missed/bookmarked K12 words go into the Review Book; parents can lock Pre-K mode in Settings (`2 + 3 = ?`)
- **Scalable Offline PWA**: Precaches app shell + 100 Pre-K MP3s (`public/audio/prek/`); runtime-caches K12 unit JSONs and K12 MP3s (`public/audio/k12/`)

## Local Development

```bash
npm install
npm run dev -- --host
```

## Quality Checks & Build

```bash
npm test
npm run lint
npm run build
```

## Adding Vocabulary

- **Pre-K words**: Update `src/data/prekThemes.ts` and add SVG artwork in `src/components/illustrations/`.
- **K12 units**: Add unit JSON files under `public/vocab/units/` and register them in `public/vocab/catalog.json`.
- **Generate MP3 audio**:

```bash
pip install edge-tts
python scripts/generate-audio.py
```
