#!/usr/bin/env python3
"""
3-Ink / 4-Ink Risograph Plate Separator, Native RGBA Alpha Passthrough, Zero-Gap Cropper,
Vector Contour Tracer & 3D Point-Cloud Sampler for Cinema-Grade MVs (`cinema-code-mv` v3.0).

Capabilities:
  1. Clean background matting across 4 modes:
     - `alpha`     : Native transparent-background PNG passthrough (preserves generator RGBA alpha directly!)
     - `flat`      : Solid neutral-gray or pure-white backdrop (exterior flood-filled safely)
     - `fullbleed` : Edge-to-edge dramatic 16:9 artwork (keeps canvas intact; optional border trim)
     - `darksky`   : Removes ONLY exterior dark obsidian sky connected to upper/left/right sky borders
                     while keeping dark clothing, hair outlines, and bows 100% solid.
  2. 3-ink (`primary`, `dark`, `light`) OR 4-ink (+ dedicated `--accent-hue` plate, e.g., crimson)
     separation + crisp composite RGBA + 0px bottom-gap tight crop.
  3. Automatic `flatBottom` detection so SpriteFX knows when to apply bottom-edge dissolution.
  4. High-precision OpenCV vector contour tracing (`RETR_CCOMP` + `approxPolyDP`) for infinite-zoom 4K passes.
  5. Optional importance-weighted 3D starlight point-cloud sampling for harmonizing external album art/stills.

Usage examples:
  # Separate a native transparent-background cutout with 4-ink (cobalt + crimson):
  python separate_ink_plates.py --input raw/hero_rgba.png --name hero --mode alpha --ink-hue blue --accent-hue red --output-dir processed --vectors-json data/vectors.json --trace-vectors

  # Batch process from a JSON manifest:
  python separate_ink_plates.py --manifest assets_manifest.json --raw-dir raw --output-dir processed --vectors-json data/vectors.json

  # Sample a 1,650-point 3D starlight point cloud from an album cover cutout:
  python separate_ink_plates.py --pointcloud-image processed/cover_cutout.png --pointcloud-out data/pointcloud.json --points 1650
"""
from __future__ import annotations

import argparse
import json
from pathlib import Path
from typing import Dict, List, Optional, Tuple

import cv2
import numpy as np
from PIL import Image

HUE_RGB_MAP: Dict[str, Tuple[int, int, int]] = {
    "blue": (59, 130, 246),
    "red": (230, 0, 57),
    "amber": (245, 158, 11),
    "emerald": (16, 185, 129),
    "violet": (139, 92, 246),
}


def compute_ink_score(r: np.ndarray, g: np.ndarray, b: np.ndarray, hue: str) -> np.ndarray:
    """Returns a chromatic dominance score selecting a Risograph pigment plate."""
    hue = hue.lower()
    if hue == "blue":
        return (b - r) * 1.15 + (b - g) * 0.45
    if hue == "red":
        return (r - b) * 1.15 + (r - g) * 0.55
    if hue == "amber":
        return (r - b) * 1.10 + (g - b) * 0.65
    if hue == "emerald":
        return (g - r) * 1.15 + (g - b) * 0.45
    if hue == "violet":
        return ((r + b) * 0.5 - g) * 1.45
    raise ValueError(f"Unsupported ink hue '{hue}'. Choose from: blue, red, amber, emerald, violet.")


def separate_asset(
    img_path: Path,
    name: str,
    out_dir: Path,
    mode: str = "flat",
    ink_hue: str = "blue",
    accent_hue: Optional[str] = None,
    ink_rgb: Optional[Tuple[int, int, int]] = None,
    trim_pct: float = 0.0,
    trace_vectors: bool = False,
    right_sky_frac: float = 0.52,
) -> dict:
    if accent_hue in (None, "", "none"):
        accent_hue = None
    if ink_rgb is None:
        ink_rgb = HUE_RGB_MAP.get(ink_hue.lower(), (59, 130, 246))

    im_rgba = Image.open(img_path).convert("RGBA")
    if trim_pct > 0.0:
        w0, h0 = im_rgba.size
        dx, dy = int(round(w0 * trim_pct)), int(round(h0 * trim_pct))
        im_rgba = im_rgba.crop((dx, dy, w0 - dx, h0 - dy))

    arr_rgba = np.asarray(im_rgba, dtype=np.float32)
    rgb = arr_rgba[:, :, :3]
    src_alpha = arr_rgba[:, :, 3]
    h, w, _ = rgb.shape

    full_bleed = mode in ("fullbleed", "darksky")
    if mode == "alpha":
        fg_alpha = np.clip(src_alpha, 0, 255).astype(np.uint8)
        fg_bool = fg_alpha > 48
    else:
        border = np.vstack([
            rgb[:12, :, :].reshape(-1, 3),
            rgb[-12:, :, :].reshape(-1, 3),
            rgb[:, :12, :].reshape(-1, 3),
            rgb[:, -12:, :].reshape(-1, 3),
        ])
        bg_med = np.median(border, axis=0)
        is_white_bg = float(bg_med.mean()) > 232.0

        dist_bg = np.linalg.norm(rgb - bg_med[None, None, :], axis=2)
        sat = rgb.max(axis=2) - rgb.min(axis=2)
        tol = 22.0 if is_white_bg else 36.0
        bg_cand = ((dist_bg < tol) & (sat < (22.0 if is_white_bg else 38.0))).astype(np.uint8)

        if mode == "darksky":
            luma_pre = 0.299 * rgb[:, :, 0] + 0.587 * rgb[:, :, 1] + 0.114 * rgb[:, :, 2]
            sky_cand = ((luma_pre < 40.0) & (sat < 36.0)).astype(np.uint8)
            ff = sky_cand.copy()
            flood_mask = np.zeros((h + 2, w + 2), dtype=np.uint8)
            seeds = [(0, 0), (w - 1, 0), (0, h // 4), (0, h // 2), (0, (3 * h) // 4)]
            for x in range(0, w, 6):
                if ff[0, x] == 1:
                    seeds.append((x, 0))
            for y in range(0, h, 8):
                if ff[y, 0] == 1:
                    seeds.append((0, y))
                if right_sky_frac > 0 and y < int(h * right_sky_frac) and ff[y, w - 1] == 1:
                    seeds.append((w - 1, y))
            for sx, sy in seeds:
                if ff[sy, sx] == 1:
                    cv2.floodFill(ff, flood_mask, (sx, sy), 2)
            sky_mask = (ff == 2).astype(np.uint8)
            fg_raw = (1 - sky_mask).astype(np.uint8)
            num_cc, labels, stats, _ = cv2.connectedComponentsWithStats(fg_raw, connectivity=8)
            fg_mask = fg_raw.copy()
            for cid in range(1, num_cc):
                if stats[cid, cv2.CC_STAT_AREA] < 320:
                    fg_mask[labels == cid] = 0
            fg_mask = cv2.dilate(fg_mask, cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (3, 3)), iterations=1)
        elif mode == "fullbleed" and not is_white_bg:
            fg_mask = np.ones((h, w), dtype=np.uint8)
        else:
            ff = bg_cand.copy()
            flood_mask = np.zeros((h + 2, w + 2), dtype=np.uint8)
            for x in range(0, w, 3):
                if ff[0, x] == 1:
                    cv2.floodFill(ff, flood_mask, (x, 0), 2)
                if ff[h - 1, x] == 1:
                    cv2.floodFill(ff, flood_mask, (x, h - 1), 2)
            for y in range(0, h, 3):
                if ff[y, 0] == 1:
                    cv2.floodFill(ff, flood_mask, (0, y), 2)
                if ff[y, w - 1] == 1:
                    cv2.floodFill(ff, flood_mask, (w - 1, y), 2)
            if is_white_bg:
                fg_mask = (ff != 2).astype(np.uint8)
            else:
                interior_bg = (dist_bg < 18.0) & (sat < 26.0)
                fg_mask = ((ff != 2) & (~interior_bg)).astype(np.uint8)

        kernel = cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (3, 3))
        fg_mask = cv2.morphologyEx(fg_mask, cv2.MORPH_OPEN, kernel)
        fg_alpha = cv2.GaussianBlur(fg_mask.astype(np.float32) * 255.0, (3, 3), 0.7)
        fg_alpha = np.clip((fg_alpha - 24.0) * (255.0 / 215.0), 0, 255).astype(np.uint8)
        fg_bool = fg_alpha > 100

    r, g, b = rgb[:, :, 0], rgb[:, :, 1], rgb[:, :, 2]
    luma = 0.299 * r + 0.587 * g + 0.114 * b
    ink_score = compute_ink_score(r, g, b, ink_hue)

    if accent_hue:
        accent_score = compute_ink_score(r, g, b, accent_hue)
        m_accent = fg_bool & (accent_score > 46.0) & (accent_score > ink_score) & (luma > 28.0)
    else:
        m_accent = np.zeros((h, w), dtype=bool)

    m_primary = fg_bool & (~m_accent) & (ink_score > 42.0) & (luma > 34.0)
    m_dark = fg_bool & (~m_accent) & (~m_primary) & (luma < 118.0)
    m_light = fg_bool & (~m_accent) & (~m_primary) & (~m_dark)

    if not full_bleed:
        ys, xs = np.where(fg_alpha > 18)
        if len(xs) > 0:
            x0, x1 = max(0, int(xs.min()) - 2), min(w - 1, int(xs.max()) + 2)
            y0, y1 = max(0, int(ys.min()) - 2), min(h - 1, int(ys.max()))  # Exact 0px bottom gap
            fg_alpha = fg_alpha[y0 : y1 + 1, x0 : x1 + 1]
            fg_bool = fg_bool[y0 : y1 + 1, x0 : x1 + 1]
            m_accent = m_accent[y0 : y1 + 1, x0 : x1 + 1]
            m_primary = m_primary[y0 : y1 + 1, x0 : x1 + 1]
            m_dark = m_dark[y0 : y1 + 1, x0 : x1 + 1]
            m_light = m_light[y0 : y1 + 1, x0 : x1 + 1]
            h, w = fg_alpha.shape

    bot_band = (fg_alpha[max(0, h - 4) : h, :] > 30).any(axis=0)
    flat_bottom = bool(bot_band.sum() > w * 0.22)

    out_dir.mkdir(parents=True, exist_ok=True)

    def save_plate(mask: np.ndarray, suffix: str) -> None:
        a = cv2.GaussianBlur(mask.astype(np.float32) * 255.0, (3, 3), 0.65)
        a = np.minimum(np.clip(a, 0, 255).astype(np.uint8), fg_alpha)
        rgba = np.zeros((h, w, 4), dtype=np.uint8)
        rgba[:, :, :3] = 255
        rgba[:, :, 3] = a
        Image.fromarray(rgba, "RGBA").save(out_dir / f"{name}_{suffix}.png", optimize=True)

    save_plate(m_primary, "primary")
    save_plate(m_dark, "dark")
    save_plate(m_light, "light")
    if accent_hue:
        save_plate(m_accent, "accent")

    comp = np.zeros((h, w, 4), dtype=np.uint8)
    comp[m_primary, :3] = ink_rgb
    comp[m_dark, :3] = (15, 18, 25)
    comp[m_light, :3] = (245, 242, 235)
    if accent_hue:
        comp[m_accent, :3] = HUE_RGB_MAP.get(accent_hue.lower(), (230, 0, 57))
    comp[:, :, 3] = fg_alpha
    Image.fromarray(comp, "RGBA").save(out_dir / f"{name}_clean.png", optimize=True)

    def trace_layer(mask: np.ndarray, eps_px: float = 1.15, min_area: float = 14.0) -> List[List[List[float]]]:
        u8 = (mask.astype(np.uint8)) * 255
        contours, _ = cv2.findContours(u8, cv2.RETR_CCOMP, cv2.CHAIN_APPROX_NONE)
        polys = []
        for cnt in contours:
            if cv2.contourArea(cnt) < min_area:
                continue
            approx = cv2.approxPolyDP(cnt, eps_px, True)
            if len(approx) < 3:
                continue
            polys.append([[round(float(p[0][0]) / w, 4), round(float(p[0][1]) / h, 4)] for p in approx])
        return polys

    gw = 72
    gh = max(36, int(round(gw * h / max(1, w))))
    grid = np.zeros((gh, gw), dtype=np.uint8)
    small_p = cv2.resize(m_primary.astype(np.uint8), (gw, gh), interpolation=cv2.INTER_AREA)
    small_d = cv2.resize(m_dark.astype(np.uint8), (gw, gh), interpolation=cv2.INTER_AREA)
    small_l = cv2.resize(m_light.astype(np.uint8), (gw, gh), interpolation=cv2.INTER_AREA)
    small_a = cv2.resize(m_accent.astype(np.uint8), (gw, gh), interpolation=cv2.INTER_AREA)
    for yy in range(gh):
        for xx in range(gw):
            vals = (small_d[yy, xx], small_p[yy, xx], small_l[yy, xx], small_a[yy, xx])
            grid[yy, xx] = 0 if max(vals) == 0 else int(np.argmax(vals)) + 1

    info = {
        "w": int(w),
        "h": int(h),
        "aspect": round(float(w) / max(1.0, float(h)), 4),
        "flatBottom": flat_bottom,
        "hasAccent": bool(accent_hue),
        "ascii_w": gw,
        "ascii_h": gh,
        "ascii": ["".join(str(int(v)) for v in row) for row in grid],
    }
    if trace_vectors:
        vecs = {
            "primary": trace_layer(m_primary, eps_px=1.15, min_area=14.0),
            "dark": trace_layer(m_dark, eps_px=1.05, min_area=12.0),
            "light": trace_layer(m_light, eps_px=1.15, min_area=14.0),
        }
        if accent_hue:
            vecs["accent"] = trace_layer(m_accent, eps_px=1.10, min_area=12.0)
        info["vectors"] = vecs
    acc_str = f" A={m_accent.mean()*100:4.1f}%" if accent_hue else ""
    print(
        f"[Separated] {name:24s} ({mode:9s}): {w:4d}x{h:4d} flatBot={str(flat_bottom):5s} | "
        f"P={m_primary.mean()*100:4.1f}% D={m_dark.mean()*100:4.1f}% L={m_light.mean()*100:4.1f}%{acc_str}"
    )
    return info


def build_pointcloud(src: Path, out: Path, n_pts: int = 1650, seed: int = 2026) -> None:
    """Importance-weighted deterministic 3D point-cloud sampler for external artwork/album covers."""
    im = Image.open(src).convert("RGBA")
    target_w = 200
    target_h = max(64, int(round(target_w * im.height / max(1, im.width))))
    arr = np.asarray(im.resize((target_w, target_h), Image.Resampling.LANCZOS), dtype=np.float32)
    h, w, _ = arr.shape
    alpha = arr[:, :, 3] / 255.0
    rgb = arr[:, :, :3]
    luma = 0.299 * rgb[:, :, 0] + 0.587 * rgb[:, :, 1] + 0.114 * rgb[:, :, 2]
    edges = cv2.Canny(np.clip(luma, 0, 255).astype(np.uint8), 45, 130).astype(np.float32) / 255.0

    weights = alpha * (0.25 + 1.35 * (luma / 255.0) ** 1.5 + 1.8 * edges)
    weights[alpha < 0.28] = 0.0
    flat_w = weights.reshape(-1)
    valid = int((flat_w > 0).sum())
    sample_n = min(n_pts, max(1, valid))
    probs = flat_w / max(1e-6, float(flat_w.sum()))

    rng = np.random.default_rng(seed)
    idxs = rng.choice(len(flat_w), size=sample_n, replace=False, p=probs)
    pts = []
    for idx in idxs:
        yy, xx = divmod(int(idx), w)
        r, g, b = int(rgb[yy, xx, 0]), int(rgb[yy, xx, 1]), int(rgb[yy, xx, 2])
        lum = float(luma[yy, xx]) / 255.0
        nx = round((xx / max(1, w - 1) - 0.5) * 2.0, 4)
        ny = round((yy / max(1, h - 1) - 0.5) * 2.0 * (h / max(1, w)), 4)
        sz = round(float(0.8 + lum * 2.4 + edges[yy, xx] * 0.9), 2)
        pts.append([nx, ny, r, g, b, sz])

    out.parent.mkdir(parents=True, exist_ok=True)
    with open(out, "w", encoding="utf-8") as f:
        json.dump(pts, f, separators=(",", ":"))
    print(f"[PointCloud] Saved {len(pts)} stars -> {out} ({out.stat().st_size / 1024:.1f} KB)")


def parse_args() -> argparse.Namespace:
    p = argparse.ArgumentParser(description="3/4-ink Risograph plate separator, alpha passthrough, vector tracer & 3D point-cloud sampler.")
    p.add_argument("--input", type=Path, help="Single raw image path to separate.")
    p.add_argument("--name", type=str, help="Asset name for single-image mode (defaults to file stem).")
    p.add_argument("--manifest", type=Path, help="JSON list of asset specs: [{name, file?, mode?, inkHue?, accentHue?, trim?, vectors?, rightSkyFrac?}].")
    p.add_argument("--raw-dir", type=Path, default=Path("."), help="Base directory for manifest raw files.")
    p.add_argument("--output-dir", type=Path, default=Path("processed"), help="Output directory for RGBA plates.")
    p.add_argument("--vectors-json", type=Path, help="Output path for traced vector & ASCII catalog JSON.")
    p.add_argument("--mode", choices=["alpha", "flat", "fullbleed", "darksky"], default="flat")
    p.add_argument("--ink-hue", choices=["blue", "red", "amber", "emerald", "violet"], default="blue")
    p.add_argument("--accent-hue", choices=["none", "blue", "red", "amber", "emerald", "violet"], default="none", help="Optional 4th dedicated accent ink plate.")
    p.add_argument("--trim", type=float, default=0.0, help="Border trim fraction (e.g. 0.032 trims 3.2%% each side).")
    p.add_argument("--trace-vectors", action="store_true", help="Include OpenCV vector polygons in catalog.")
    p.add_argument("--pointcloud-image", type=Path, help="Optional RGBA artwork to sample into a 3D starlight point cloud.")
    p.add_argument("--pointcloud-out", type=Path, help="Output JSON path for 3D point cloud.")
    p.add_argument("--points", type=int, default=1650, help="Number of 3D point-cloud stars to sample.")
    return p.parse_args()


def main() -> None:
    args = parse_args()
    catalog: Dict[str, dict] = {}

    if args.manifest:
        specs = json.loads(args.manifest.read_text(encoding="utf-8"))
        for item in specs:
            name = item["name"]
            rel = item.get("file")
            src = (args.raw_dir / rel) if rel else (args.raw_dir / f"{name}.png")
            if not src.exists():
                alt = args.raw_dir / f"{name}.jpg"
                src = alt if alt.exists() else src
            if not src.exists():
                print(f"[SKIP] Missing asset: {src}")
                continue
            catalog[name] = separate_asset(
                src,
                name=name,
                out_dir=args.output_dir,
                mode=item.get("mode", args.mode),
                ink_hue=item.get("inkHue", args.ink_hue),
                accent_hue=item.get("accentHue", args.accent_hue),
                trim_pct=float(item.get("trim", args.trim)),
                trace_vectors=bool(item.get("vectors", args.trace_vectors)),
                right_sky_frac=float(item.get("rightSkyFrac", 0.52)),
            )
    elif args.input:
        name = args.name or args.input.stem
        catalog[name] = separate_asset(
            args.input,
            name=name,
            out_dir=args.output_dir,
            mode=args.mode,
            ink_hue=args.ink_hue,
            accent_hue=args.accent_hue,
            trim_pct=args.trim,
            trace_vectors=args.trace_vectors,
        )

    if catalog and args.vectors_json:
        args.vectors_json.parent.mkdir(parents=True, exist_ok=True)
        args.vectors_json.write_text(json.dumps(catalog, separators=(",", ":")), encoding="utf-8")
        print(f"[Catalog] Saved {args.vectors_json} ({args.vectors_json.stat().st_size / 1024:.1f} KB)")

    if args.pointcloud_image and args.pointcloud_out:
        build_pointcloud(args.pointcloud_image, args.pointcloud_out, n_pts=args.points)


if __name__ == "__main__":
    main()
