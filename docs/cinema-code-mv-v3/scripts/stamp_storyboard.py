#!/usr/bin/env python3
"""
Numbered Storyboard Contact-Sheet Badge Stamper & Unified Review Poster Builder
for Cinema-Grade Code-Driven Music Videos (`cinema-code-mv`).

Stamps crisp high-contrast shot IDs (`#01 00:01.4 Shot Label`) and cell borders onto
raw contact sheets rendered from the MV engine, and optionally stitches multiple sheets
into a single director-review poster JPEG.

Manifest JSON schema:
  {
    "sheets": [
      {
        "input": "raw_part1.png",
        "output": "V1_Storyboard_Part1.jpg",
        "cols": 4,
        "shots": [
          {"num": "#01", "time": "00:01.4", "label": "Opening Boot"},
          {"num": "#02", "time": "00:04.2", "label": "Title Drop"}
        ]
      }
    ]
  }

Usage:
  python stamp_storyboard.py --manifest shots.json --base-dir storyboard_review --poster V1_ALL.jpg
"""
from __future__ import annotations

import argparse
import json
import os
import shutil
from pathlib import Path
from typing import List, Optional

from PIL import Image, ImageDraw, ImageFont


def load_font(size: int) -> ImageFont.FreeTypeFont | ImageFont.ImageFont:
    candidates = [
        r"C:\Windows\Fonts\consolab.ttf",
        r"C:\Windows\Fonts\segoeuib.ttf",
        r"C:\Windows\Fonts\arialbd.ttf",
        "/usr/share/fonts/truetype/dejavu/DejaVuSansMono-Bold.ttf",
        "/System/Library/Fonts/Menlo.ttc",
    ]
    for candidate in candidates:
        if os.path.exists(candidate):
            try:
                return ImageFont.truetype(candidate, size)
            except OSError:
                continue
    return ImageFont.load_default()


def stamp_sheet(
    raw_path: Path,
    shots: List[dict],
    out_path: Path,
    cols: int = 4,
    cell_w: int = 960,
    cell_h: int = 540,
    pad: int = 8,
    copy_to_dir: Optional[Path] = None,
) -> Image.Image:
    img = Image.open(raw_path).convert("RGB")
    actual_cols = (img.width - pad) // (cell_w + pad)
    if actual_cols > 0:
        cols = actual_cols
    draw = ImageDraw.Draw(img)
    font = load_font(max(18, int(round(cell_h * 0.048))))

    for idx, shot in enumerate(shots):
        r, c = divmod(idx, cols)
        x0 = pad + c * (cell_w + pad)
        y0 = pad + r * (cell_h + pad)
        draw.rectangle([x0 - 2, y0 - 2, x0 + cell_w + 1, y0 + cell_h + 1], outline=(56, 189, 248), width=3)

        text = f" {shot['num']}  {shot['time']}  {shot['label']} "
        bbox = draw.textbbox((0, 0), text, font=font)
        tw, th = bbox[2] - bbox[0], bbox[3] - bbox[1]
        bx0, by0 = x0 + 10, y0 + 10
        bx1, by1 = bx0 + tw + 16, by0 + th + 16
        draw.rectangle([bx0, by0, bx1, by1], fill=(10, 14, 24), outline=(250, 204, 21), width=3)
        draw.text((bx0 + 8, by0 + 5), text, font=font, fill=(250, 204, 21))

    out_path.parent.mkdir(parents=True, exist_ok=True)
    img.save(out_path, quality=92, optimize=True)
    if copy_to_dir:
        copy_to_dir.mkdir(parents=True, exist_ok=True)
        shutil.copy2(out_path, copy_to_dir / out_path.name)
    print(f"[Stamped] {out_path.name} ({img.width}x{img.height}, cols={cols}, shots={len(shots)})")
    return img


def build_poster(imgs: List[Image.Image], poster_path: Path, target_w: int = 2880) -> None:
    resized = []
    for im in imgs:
        h = int(round(im.height * (target_w / max(1, im.width))))
        resized.append(im.resize((target_w, h), Image.Resampling.LANCZOS))
    total_h = sum(im.height for im in resized) + 24 * max(0, len(resized) - 1)
    poster = Image.new("RGB", (target_w, total_h), (8, 12, 22))
    y = 0
    for im in resized:
        poster.paste(im, (0, y))
        y += im.height + 24
    poster_path.parent.mkdir(parents=True, exist_ok=True)
    poster.save(poster_path, quality=90, optimize=True)
    print(f"[Poster] {poster_path} ({poster.width}x{poster.height})")


def main() -> None:
    p = argparse.ArgumentParser(description="Stamp numbered storyboard badges onto MV contact sheets.")
    p.add_argument("--manifest", type=Path, required=True, help="JSON manifest describing sheets and shots.")
    p.add_argument("--base-dir", type=Path, default=Path("."), help="Base directory for relative sheet paths.")
    p.add_argument("--copy-dir", type=Path, help="Optional second directory (e.g. artifacts dir) to copy stamped sheets into.")
    p.add_argument("--poster", type=Path, help="Optional path to save a unified multi-sheet review poster.")
    p.add_argument("--poster-width", type=int, default=2880, help="Target width for the unified review poster.")
    p.add_argument("--cell-w", type=int, default=960)
    p.add_argument("--cell-h", type=int, default=540)
    p.add_argument("--pad", type=int, default=8)
    args = p.parse_args()

    cfg = json.loads(args.manifest.read_text(encoding="utf-8"))
    stamped: List[Image.Image] = []
    for sheet in cfg["sheets"]:
        in_p = Path(sheet["input"])
        if not in_p.is_absolute():
            in_p = args.base_dir / in_p
        out_p = Path(sheet["output"])
        if not out_p.is_absolute():
            out_p = args.base_dir / out_p
        im = stamp_sheet(
            raw_path=in_p,
            shots=sheet["shots"],
            out_path=out_p,
            cols=int(sheet.get("cols", 4)),
            cell_w=int(sheet.get("cellW", args.cell_w)),
            cell_h=int(sheet.get("cellH", args.cell_h)),
            pad=int(sheet.get("pad", args.pad)),
            copy_to_dir=args.copy_dir,
        )
        stamped.append(im)

    if args.poster and stamped:
        poster_p = args.poster if args.poster.is_absolute() else (args.base_dir / args.poster)
        build_poster(stamped, poster_p, target_w=args.poster_width)


if __name__ == "__main__":
    main()
