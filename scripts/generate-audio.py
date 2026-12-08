"""
Generate natural English pronunciation MP3 files into public/audio/ using edge-tts.

Usage (with edge-tts installed):
    python scripts/generate-audio.py
"""

from __future__ import annotations

import asyncio
from pathlib import Path
import re
import edge_tts

ROOT = Path(__file__).resolve().parent.parent
THEMES_TS = ROOT / "src" / "data" / "themes.ts"
OUT_DIR = ROOT / "public" / "audio"

# AnaNeural is warm, bright, and kid-friendly; JennyNeural is a solid backup.
VOICE = "en-US-AnaNeural"
RATE = "-10%"

PHRASES: dict[str, str] = {
    "great": "Great!",
    "awesome": "Awesome!",
    "yay": "Yay!",
    "oops": "Oops, try again!",
    "new_sticker": "You got a new sticker!",
    "lets_play": "Let's play!",
}


def extract_words_from_themes() -> dict[str, str]:
    content = THEMES_TS.read_text(encoding="utf-8")
    pattern = re.compile(r"id:\s*'([^']+)'\s*,\s*word:\s*'([^']+)'")
    words = {match.group(1): match.group(2) for match in pattern.finditer(content)}
    if not words:
        raise RuntimeError(f"No words found in {THEMES_TS}")
    return words


async def synthesize(key: str, text: str, semaphore: asyncio.Semaphore) -> None:
    out_path = OUT_DIR / f"{key}.mp3"
    if out_path.exists() and out_path.stat().st_size > 0:
        return
    async with semaphore:
        communicate = edge_tts.Communicate(text=text, voice=VOICE, rate=RATE)
        await communicate.save(str(out_path))
        print(f"Generated {out_path.relative_to(ROOT)} ({text})")


async def main() -> None:
    OUT_DIR.mkdir(parents=True, exist_ok=True)
    items = {**extract_words_from_themes(), **PHRASES}
    semaphore = asyncio.Semaphore(5)
    await asyncio.gather(*(synthesize(k, v, semaphore) for k, v in items.items()))
    print(f"Done. Total audio files in {OUT_DIR.relative_to(ROOT)}: {len(list(OUT_DIR.glob('*.mp3')))}")


if __name__ == "__main__":
    asyncio.run(main())
