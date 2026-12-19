"""
Generate natural English and Chinese pronunciation MP3 files into:
  - public/audio/prek/<id>.mp3 & public/audio/prek-zh/<id>.mp3
  - public/audio/k12/<word>.mp3 & public/audio/k12-zh/<word>.mp3
  - public/audio/phrases/<key>.mp3

Usage (with edge-tts installed):
    python scripts/generate-audio.py
"""

from __future__ import annotations

import asyncio
import json
from pathlib import Path
import re
import edge_tts

ROOT = Path(__file__).resolve().parent.parent
PREK_TS = ROOT / "src" / "data" / "prekThemes.ts"
UNITS_DIR = ROOT / "public" / "vocab" / "units"
AUDIO_DIR = ROOT / "public" / "audio"

VOICE = "en-US-AnaNeural"
RATE = "-10%"
ZH_VOICE = "zh-CN-XiaoxiaoNeural"
ZH_RATE = "-5%"

PHRASES: dict[str, str] = {
    "great": "Great!",
    "awesome": "Awesome!",
    "yay": "Yay!",
    "oops": "Oops, try again!",
    "new_sticker": "You got a new sticker!",
    "lets_play": "Let's play!",
}


def normalize_zh_speech(raw: str) -> str:
    return raw.replace("；", "，").replace(";", "，").strip()


def extract_prek_words() -> list[tuple[Path, str, str, str]]:
    content = PREK_TS.read_text(encoding="utf-8")
    pattern = re.compile(r"w\(\s*'([^']+)'\s*,\s*'([^']+)'\s*,\s*'([^']+)'")
    tasks: list[tuple[Path, str, str, str]] = []
    for match in pattern.finditer(content):
        word_id, word_text, zh_text = match.group(1), match.group(2), match.group(3)
        tasks.append((AUDIO_DIR / "prek" / f"{word_id}.mp3", word_text, VOICE, RATE))
        tasks.append(
            (AUDIO_DIR / "prek-zh" / f"{word_id}.mp3", normalize_zh_speech(zh_text), ZH_VOICE, ZH_RATE)
        )
    if not tasks:
        raise RuntimeError(f"No Pre-K words found in {PREK_TS}")
    return tasks


def extract_k12_words() -> list[tuple[Path, str, str, str]]:
    seen_urls: set[str] = set()
    tasks: list[tuple[Path, str, str, str]] = []
    for json_file in sorted(UNITS_DIR.glob("*.json")):
        data = json.loads(json_file.read_text(encoding="utf-8"))
        for item in data.get("words", []):
            audio_url: str = item["audioUrl"]
            if audio_url in seen_urls:
                continue
            seen_urls.add(audio_url)
            rel = audio_url.lstrip("/")
            zh_rel = rel.replace("audio/k12/", "audio/k12-zh/", 1)
            tasks.append((ROOT / "public" / rel, item["word"], VOICE, RATE))
            tasks.append(
                (ROOT / "public" / zh_rel, normalize_zh_speech(item["zh"]), ZH_VOICE, ZH_RATE)
            )
    return tasks


async def synthesize(
    out_path: Path,
    text: str,
    voice: str,
    rate: str,
    semaphore: asyncio.Semaphore,
) -> None:
    if out_path.exists() and out_path.stat().st_size > 0:
        return
    out_path.parent.mkdir(parents=True, exist_ok=True)
    async with semaphore:
        communicate = edge_tts.Communicate(text=text, voice=voice, rate=rate)
        await communicate.save(str(out_path))
        print(f"Generated {out_path.relative_to(ROOT)} ({text})")


async def main() -> None:
    tasks: list[tuple[Path, str, str, str]] = []
    tasks.extend(extract_prek_words())
    tasks.extend(extract_k12_words())
    for key, text in PHRASES.items():
        tasks.append((AUDIO_DIR / "phrases" / f"{key}.mp3", text, VOICE, RATE))

    semaphore = asyncio.Semaphore(6)
    await asyncio.gather(
        *(synthesize(path, text, voice, rate, semaphore) for path, text, voice, rate in tasks)
    )
    total = len(list(AUDIO_DIR.rglob("*.mp3")))
    print(f"Done. Total MP3 files in {AUDIO_DIR.relative_to(ROOT)}: {total}")


if __name__ == "__main__":
    asyncio.run(main())
