"""
3-Ink Color Separation, Zero-Gap Tight Cropping & High-Precision Vector Contour Tracer
for Antigravity x Gemini x Miracle Milk V3 MV Assets.

Key V3 guarantees:
  1. Handles BOTH neutral-gray backgrounds AND pure-white (#FFFFFF) backgrounds cleanly
     without punching holes into cream skin/blouse highlights.
  2. Tight-crops every non-full-bleed asset to its EXACT non-transparent content bounding
     box (0px phantom bottom gap!), so flush-bottom anchoring NEVER leaves a floating
     horizontal crop line.
  3. Automatically detects and records `flatBottom` per asset in `traced_vectors.json`.
"""
from __future__ import annotations

import json
from pathlib import Path
from typing import Dict, List, Tuple

import cv2
import numpy as np
from PIL import Image

ROOT = Path(__file__).resolve().parent.parent
RAW_DIR = ROOT / "assets" / "raw"
OUT_DIR = ROOT / "assets" / "processed"
VEC_OUT = ROOT / "data" / "traced_vectors.json"


def prepare_miracle_soul() -> None:
    dst = OUT_DIR / "miracle_soul.png"
    if dst.exists():
        return
    src = None
    for base in [ROOT, ROOT.parent, ROOT.parent.parent]:
        cand = base / "Gemini_Generated_Image_2f568d3f24b4bb1e.png"
        if cand.exists():
            src = cand
            break
    if not src:
        print("  [SKIP] Gemini cutout not found for miracle_soul.png")
        return
    im = Image.open(src).convert("RGBA")
    arr = np.asarray(im)
    ys, xs = np.where(arr[:, :, 3] > 18)
    if len(xs) > 0:
        im = im.crop((int(xs.min()), int(ys.min()), int(xs.max()) + 1, int(ys.max()) + 1))
    if im.height > 1600:
        nw = int(round(im.width * (1600 / im.height)))
        im = im.resize((nw, 1600), Image.Resampling.LANCZOS)
    OUT_DIR.mkdir(parents=True, exist_ok=True)
    im.save(dst, optimize=True)
    print(f"  [Prepared] miracle_soul.png: {im.size[0]}x{im.size[1]} RGBA")


def separate_asset(img_path: Path, name: str, full_bleed: bool = False, dark_sky_cutout: bool = False, trim_pct: float = 0.0, four_ink: bool = False) -> dict:
    im = Image.open(img_path).convert("RGB")
    if trim_pct > 0.0:
        w0, h0 = im.size
        dx, dy = int(round(w0 * trim_pct)), int(round(h0 * trim_pct))
        im = im.crop((dx, dy, w0 - dx, h0 - dy))
    rgb = np.asarray(im, dtype=np.float32)
    h, w, _ = rgb.shape

    # Estimate flat neutral background color from image borders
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

    if dark_sky_cutout:
        # Remove ONLY exterior dark obsidian sky connected to top-left/top-right sky edges
        # while keeping dark turtleneck, black bow tie & outlines 100% solid!
        luma_pre = 0.299 * rgb[:, :, 0] + 0.587 * rgb[:, :, 1] + 0.114 * rgb[:, :, 2]
        sky_cand = ((luma_pre < 40.0) & (sat < 36.0)).astype(np.uint8)
        if name in ("maiden_finale_peaceful", "maiden_tragic_release", "maiden_crimson_cage_finale", "maiden_hollow_heart_cut"):
            pass
        ff = sky_cand.copy()
        flood_mask = np.zeros((h + 2, w + 2), dtype=np.uint8)
        seeds = [(0, 0), (w - 1, 0), (0, h // 4), (0, h // 2), (0, (3 * h) // 4)]
        for x in range(0, w, 6):
            if ff[0, x] == 1:
                seeds.append((x, 0))
            if four_ink and ff[h - 1, x] == 1:
                seeds.append((x, h - 1))
        for y in range(0, h, 8):
            if ff[y, 0] == 1:
                seeds.append((0, y))
            if name in ("maiden_finale_peaceful", "maiden_tragic_release", "maiden_crimson_cage_finale", "maiden_hollow_heart_cut") and ff[y, w - 1] == 1:
                seeds.append((w - 1, y))
        for sx, sy in seeds:
            if ff[sy, sx] == 1:
                cv2.floodFill(ff, flood_mask, (sx, sy), 2)
        sky_mask = (ff == 2).astype(np.uint8)
        # For 4-ink dark-void plates with crossing crimson threads, also clear enclosed pitch-black void pockets
        # trapped between red threads (strictly luma < 20 & sat < 18, area > 450, leaving skirt/bow/hair outlines intact!)
        if four_ink:
            deep_void = ((luma_pre < 18.0) & (sat < 16.0) & (sky_mask == 0)).astype(np.uint8)
            n_vc, v_lab, v_st, _ = cv2.connectedComponentsWithStats(deep_void, connectivity=8)
            for cid in range(1, n_vc):
                area = v_st[cid, cv2.CC_STAT_AREA]
                cx = v_st[cid, cv2.CC_STAT_LEFT] + v_st[cid, cv2.CC_STAT_WIDTH] * 0.5
                cy = v_st[cid, cv2.CC_STAT_TOP] + v_st[cid, cv2.CC_STAT_HEIGHT] * 0.5
                # Protect central bow/skirt core while clearing dark void pockets between outer crossing red threads!
                in_skirt_core = (name == "maiden_crimson_cage_finale" and 0.36 * w < cx < 0.62 * w and 0.52 * h < cy < 0.85 * h)
                if area > 450 and not in_skirt_core:
                    sky_mask[v_lab == cid] = 1
        # Also remove tiny isolated star specks (< 260 px^2) stranded inside the removed dark sky region!
        fg_raw = (1 - sky_mask).astype(np.uint8)
        num_cc, labels, stats, _ = cv2.connectedComponentsWithStats(fg_raw, connectivity=8)
        fg_mask = fg_raw.copy()
        for cid in range(1, num_cc):
            if stats[cid, cv2.CC_STAT_AREA] < 320:
                fg_mask[labels == cid] = 0
        # Slight dilation of foreground by 1px so ink contours never get eaten
        fg_mask = cv2.dilate(fg_mask, cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (3, 3)), iterations=1)
    elif full_bleed and not is_white_bg:
        # Full-bleed dark-backdrop splash (e.g. eye_closeup, crying_splash, trance_eye): keep entire canvas intact!
        fg_mask = np.ones((h, w), dtype=np.uint8)
        if name == "maiden_eye_closeup":
            ff = bg_cand.copy()
            flood_mask = np.zeros((h + 2, w + 2), dtype=np.uint8)
            for sx, sy in [(0, 0), (w - 1, 0), (0, h - 1), (w - 1, h - 1)]:
                if ff[sy, sx] == 1:
                    cv2.floodFill(ff, flood_mask, (sx, sy), 2)
            fg_mask[ff == 2] = 0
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

    # Clean tiny stray specks & smooth alpha edge by 1px anti-aliasing
    kernel = cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (3, 3))
    fg_mask = cv2.morphologyEx(fg_mask, cv2.MORPH_OPEN, kernel)
    fg_alpha = cv2.GaussianBlur(fg_mask.astype(np.float32) * 255.0, (3, 3), 0.7)
    fg_alpha = np.clip((fg_alpha - 24.0) * (255.0 / 215.0), 0, 255).astype(np.uint8)
    fg_bool = fg_alpha > 100

    # Classify foreground pixels strictly into 3 (or 4 with vivid crimson!) pure ink plates:
    r, g, b = rgb[:, :, 0], rgb[:, :, 1], rgb[:, :, 2]
    luma = 0.299 * r + 0.587 * g + 0.114 * b
    blue_score = (b - r) * 1.15 + (b - g) * 0.45
    red_score = (r - b) * 1.15 + (r - g) * 0.65

    m_crimson = fg_bool & (red_score > 46.0) & (r > 95.0) if four_ink else np.zeros((h, w), dtype=bool)
    m_blue = fg_bool & (~m_crimson) & (blue_score > 42.0) & (luma > 34.0)
    m_dark = fg_bool & (~m_crimson) & (~m_blue) & (luma < 118.0)
    m_cream = fg_bool & (~m_crimson) & (~m_blue) & (~m_dark)

    # TIGHT-CROP non-full-bleed assets to EXACT foreground bounding box (ZERO floating bottom gap!)
    if not full_bleed:
        ys, xs = np.where(fg_alpha > 18)
        if len(xs) > 0:
            x0, x1 = max(0, int(xs.min()) - 2), min(w - 1, int(xs.max()) + 2)
            y0, y1 = max(0, int(ys.min()) - 2), min(h - 1, int(ys.max()))  # EXACT 0px bottom gap!
            fg_alpha = fg_alpha[y0 : y1 + 1, x0 : x1 + 1]
            fg_bool = fg_bool[y0 : y1 + 1, x0 : x1 + 1]
            m_crimson = m_crimson[y0 : y1 + 1, x0 : x1 + 1]
            m_blue = m_blue[y0 : y1 + 1, x0 : x1 + 1]
            m_dark = m_dark[y0 : y1 + 1, x0 : x1 + 1]
            m_cream = m_cream[y0 : y1 + 1, x0 : x1 + 1]
            h, w = fg_alpha.shape

    # Detect whether the asset ends in a flat horizontal crop line at the bottom
    bot_band = (fg_alpha[max(0, h - 4) : h, :] > 30).any(axis=0)
    flat_bottom = bool(bot_band.sum() > w * 0.22)

    def save_plate(mask: np.ndarray, out_name: str, color: Tuple[int, int, int]) -> None:
        a = cv2.GaussianBlur(mask.astype(np.float32) * 255.0, (3, 3), 0.65)
        a = np.clip(a, 0, 255).astype(np.uint8)
        a = np.minimum(a, fg_alpha)
        rgba = np.zeros((h, w, 4), dtype=np.uint8)
        rgba[:, :, 0] = color[0]
        rgba[:, :, 1] = color[1]
        rgba[:, :, 2] = color[2]
        rgba[:, :, 3] = a
        Image.fromarray(rgba, "RGBA").save(OUT_DIR / f"{name}_{out_name}.png", optimize=True)

    OUT_DIR.mkdir(parents=True, exist_ok=True)
    save_plate(m_blue, "blue", (255, 255, 255))
    save_plate(m_dark, "dark", (255, 255, 255))
    save_plate(m_cream, "cream", (255, 255, 255))
    if four_ink:
        save_plate(m_crimson, "crimson", (255, 255, 255))

    comp = np.zeros((h, w, 4), dtype=np.uint8)
    comp[m_blue, :3] = (59, 130, 246)
    comp[m_dark, :3] = (15, 18, 25)
    comp[m_cream, :3] = (245, 242, 235)
    if four_ink:
        comp[m_crimson, :3] = (230, 0, 57)
    comp[:, :, 3] = fg_alpha
    Image.fromarray(comp, "RGBA").save(OUT_DIR / f"{name}_clean.png", optimize=True)

    def trace_layer(mask: np.ndarray, eps_px: float = 1.35, min_area: float = 18.0) -> List[List[List[float]]]:
        u8 = (mask.astype(np.uint8)) * 255
        contours, _ = cv2.findContours(u8, cv2.RETR_CCOMP, cv2.CHAIN_APPROX_NONE)
        polys = []
        for cnt in contours:
            area = cv2.contourArea(cnt)
            if area < min_area:
                continue
            approx = cv2.approxPolyDP(cnt, eps_px, True)
            if len(approx) < 3:
                continue
            pts = [[round(float(p[0][0]) / w, 4), round(float(p[0][1]) / h, 4)] for p in approx]
            polys.append(pts)
        return polys

    gw = 72
    gh = max(36, int(round(gw * h / w)))
    grid = np.zeros((gh, gw), dtype=np.uint8)
    small_b = cv2.resize(m_blue.astype(np.uint8), (gw, gh), interpolation=cv2.INTER_AREA)
    small_d = cv2.resize(m_dark.astype(np.uint8), (gw, gh), interpolation=cv2.INTER_AREA)
    small_c = cv2.resize(m_cream.astype(np.uint8), (gw, gh), interpolation=cv2.INTER_AREA)
    for yy in range(gh):
        for xx in range(gw):
            vals = (small_d[yy, xx], small_b[yy, xx], small_c[yy, xx])
            grid[yy, xx] = 0 if max(vals) == 0 else int(np.argmax(vals)) + 1

    info = {
        "w": int(w),
        "h": int(h),
        "aspect": round(float(w) / max(1.0, float(h)), 4),
        "flatBottom": flat_bottom,
        "ascii_w": gw,
        "ascii_h": gh,
        "ascii": ["".join(str(int(v)) for v in row) for row in grid],
    }
    if name in (
        "maiden_eye_closeup", "maiden_reach", "maiden_bust", "maiden_zerog",
        "maiden_crying_splash", "maiden_curled", "maiden_falling",
        "maiden_trance_eye", "maiden_awakened_gaze", "maiden_wings_starlight",
        "maiden_glass_trapped", "maiden_finale_peaceful", "maiden_tragic_release",
        "maiden_crimson_cage_finale", "maiden_hollow_heart_cut",
    ):
        info["vectors"] = {
            "blue": trace_layer(m_blue, eps_px=1.15, min_area=14.0),
            "dark": trace_layer(m_dark, eps_px=1.05, min_area=12.0),
            "cream": trace_layer(m_cream, eps_px=1.15, min_area=14.0),
            **({"crimson": trace_layer(m_crimson, eps_px=1.05, min_area=10.0)} if four_ink else {}),
        }
    info["fourInk"] = bool(four_ink)
    print(f"  [Separated] {name:26s}: {w:4d}x{h:4d} flatBot={str(flat_bottom):5s} | B={m_blue.mean()*100:4.1f}% D={m_dark.mean()*100:4.1f}% C={m_cream.mean()*100:4.1f}% R={m_crimson.mean()*100:4.1f}%")
    return info


def build_miracle_pointcloud() -> None:
    src = OUT_DIR / "miracle_soul.png"
    out = ROOT / "data" / "miracle_pointcloud.json"
    if not src.exists():
        print("  [SKIP] miracle_soul.png not found for pointcloud")
        return
    im = Image.open(src).convert("RGBA")
    im_small = im.resize((200, 178), Image.Resampling.LANCZOS)
    arr = np.asarray(im_small, dtype=np.float32)
    h, w, _ = arr.shape
    alpha = arr[:, :, 3] / 255.0
    rgb = arr[:, :, :3]
    luma = 0.299 * rgb[:, :, 0] + 0.587 * rgb[:, :, 1] + 0.114 * rgb[:, :, 2]

    # Importance-weighted deterministic sampling emphasizing starry eyes, 5 collar stars & cosmic hair!
    rng = np.random.default_rng(2026)
    pts = []
    # Also compute edge magnitude so silhouette & facial contours glow sharply in 3D space!
    gray_u8 = np.clip(luma, 0, 255).astype(np.uint8)
    edges = cv2.Canny(gray_u8, 45, 130).astype(np.float32) / 255.0

    weights = alpha * (0.25 + 1.35 * (luma / 255.0) ** 1.5 + 1.8 * edges)
    weights[alpha < 0.28] = 0.0
    flat_w = weights.reshape(-1)
    probs = flat_w / max(1e-6, flat_w.sum())
    n_pts = 1650
    idxs = rng.choice(len(flat_w), size=n_pts, replace=False, p=probs)
    for idx in idxs:
        yy, xx = divmod(int(idx), w)
        r, g, b = int(rgb[yy, xx, 0]), int(rgb[yy, xx, 1]), int(rgb[yy, xx, 2])
        lum = float(luma[yy, xx]) / 255.0
        # Normalize x,y to [-1..1] centered on her face/bust
        nx = round((xx / (w - 1) - 0.5) * 2.0, 4)
        ny = round((yy / (h - 1) - 0.5) * 2.0 * (h / w), 4)
        sz = round(float(0.8 + lum * 2.4 + edges[yy, xx] * 0.9), 2)
        pts.append([nx, ny, r, g, b, sz])

    with open(out, "w", encoding="utf-8") as f:
        json.dump(pts, f, separators=(",", ":"))
    print(f"Saved Miracle Milk 3D Point Cloud: {out} ({len(pts)} stars, {out.stat().st_size / 1024:.1f} KB)")


def main() -> None:
    VEC_OUT.parent.mkdir(parents=True, exist_ok=True)
    # (name, full_bleed, dark_sky_cutout, trim_pct)
    specs = [
        ("maiden_bust", False, False, 0.0),
        ("maiden_faceless", False, False, 0.0),
        ("maiden_eye_closeup", True, False, 0.0),
        ("maiden_crying_splash", True, False, 0.0),
        ("maiden_reach", False, False, 0.0),
        ("maiden_profile", False, False, 0.0),
        ("maiden_profile_crying", False, False, 0.0),
        ("maiden_zerog", False, False, 0.0),
        ("maiden_curled", False, False, 0.0),
        ("maiden_falling", False, False, 0.0),
        ("maiden_trance_eye", True, False, 0.032),
        ("maiden_awakened_gaze", False, False, 0.0),
        ("maiden_wings_starlight", False, False, 0.0),
        ("maiden_glass_trapped", True, True, 0.0),
        ("maiden_finale_peaceful", True, True, 0.0, False),
        ("maiden_tragic_release", True, True, 0.0, False),
        ("maiden_crimson_cage_finale", True, True, 0.0, True),
        ("maiden_hollow_heart_cut", True, True, 0.0, True),
        ("hands_reaching", True, False, 0.0, False),
        ("hands_left", True, False, 0.0, False),
        ("hands_right", True, False, 0.0, False),
        ("cat_silhouette", False, False, 0.0, False),
        ("male_shift", False, False, 0.0, False),
    ]
    catalog: Dict[str, dict] = {}
    for entry in specs:
        name, full_bleed, dark_sky_cutout, trim_pct = entry[:4]
        four_ink = entry[4] if len(entry) > 4 else False
        p = RAW_DIR / f"{name}.png"
        if not p.exists():
            p = RAW_DIR / f"{name}.jpg"
        if not p.exists():
            print(f"  [SKIP] Missing {name}")
            continue
        catalog[name] = separate_asset(p, name, full_bleed=full_bleed, dark_sky_cutout=dark_sky_cutout, trim_pct=trim_pct, four_ink=four_ink)

    with open(VEC_OUT, "w", encoding="utf-8") as f:
        json.dump(catalog, f, separators=(",", ":"))
    print(f"Saved vector & ASCII catalog: {VEC_OUT} ({VEC_OUT.stat().st_size / 1024:.1f} KB)")
    prepare_miracle_soul()
    build_miracle_pointcloud()


if __name__ == "__main__":
    main()
