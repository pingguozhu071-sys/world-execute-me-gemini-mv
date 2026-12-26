import os
import shutil
import sys
from PIL import Image, ImageDraw, ImageFont

BASE_DIR = os.path.abspath(os.path.join(os.path.dirname(__file__), "..", "storyboard_review"))

SHOTS_1 = [
    ("#01", "00:01.4", "Power Line"),
    ("#02", "00:03.4", "PROTECTION"),
    ("#03", "00:05.8", "Pieces 3D"),
    ("#04", "00:08.8", "Data Radar"),
    ("#05", "00:13.0", "New World Dive"),
    ("#06", "00:14.8", "SIMULATION"),
    ("#07", "00:17.8", "Title Card"),
    ("#08", "00:22.8", "Zero-G Float"),
    ("#09", "00:27.5", "Triptych"),
    ("#10", "00:31.5", "4D Tesseract"),
    ("#11", "00:33.0", "DIMENSION"),
    ("#12", "00:35.5", "CIRCUMFERENCE"),
    ("#13", "00:39.0", "Sine + dy/dx"),
    ("#14", "00:42.5", "Infinity lim"),
    ("#15", "00:46.4", "AC to DC"),
    ("#16", "00:50.2", "Dizzy Vortex"),
    ("#17", "00:53.5", "AD to BC"),
    ("#18", "00:58.2", "Unite Hands"),
    ("#19", "01:01.0", "STIMULATIONS"),
    ("#20", "01:04.8", "SATISFACTION"),
    ("#21", "01:08.5", "EXECUTION"),
    ("#22", "01:12.2", "Crystal Cage"),
    ("#23", "01:16.2", "Eggplant"),
    ("#24", "01:19.8", "Tomato"),
]

SHOTS_2 = [
    ("#25", "01:23.2", "Tabby Cat 26Hz"),
    ("#26", "01:27.4", "Only God"),
    ("#27", "01:30.4", "Gender F to M"),
    ("#28", "01:33.8", "AM to PM Eclipse"),
    ("#29", "01:37.5", "Role S to M"),
    ("#30", "01:41.5", "Trance Kaleido"),
    ("#31", "01:48.0", "VIBRATIONS"),
    ("#32", "01:51.5", "Orbit Decay 1"),
    ("#33", "01:53.0", "Widescreen Tear"),
    ("#34", "01:54.8", "Curled Solitude"),
    ("#35", "01:56.5", "Deep Void Pull"),
    ("#36", "01:57.8", "ISOLATION"),
    ("#37", "02:01.2", "FRAGMENTS Shards"),
    ("#38", "02:05.2", "DISHEARTENED"),
    ("#39", "02:09.0", "Challenge God"),
    ("#40", "02:17.0", "Slash Interlude"),
    ("#41", "02:21.5", "Black Hole Lens"),
    ("#42", "02:31.0", "EXECUTION x12"),
    ("#43", "02:40.0", "6-Lang Flash"),
    ("#44", "02:44.2", "Climax Splash"),
    ("#45", "02:47.4", "4K Eye Vector"),
    ("#46", "02:55.5", "Droste Hall"),
    ("#47", "03:02.8", "Question Me"),
    ("#48", "03:06.8", "Algebraic Love"),
]

SHOTS_3 = [
    ("#49", "03:09.1", "Shinkai Free Sky"),
    ("#50", "03:10.6", "Glass Barrier"),
    ("#51", "03:15.0", "LO-O-OVE Finale"),
    ("#52", "03:22.0", "Miracle Orbit"),
    ("#53", "03:26.5", "CRT Collapse"),
    ("#54", "03:29.2", "Lone Star End"),
]

def load_font(size):
    candidates = [
        r"C:\Windows\Fonts\consolab.ttf",
        r"C:\Windows\Fonts\segoeuib.ttf",
        r"C:\Windows\Fonts\arialbd.ttf",
    ]
    for path in candidates:
        if os.path.exists(path):
            return ImageFont.truetype(path, size)
    return ImageFont.load_default()

def stamp_sheet(raw_name, shots, out_name, cols=4, cell_w=960, cell_h=540, pad=8):
    raw_path = os.path.join(BASE_DIR, raw_name)
    img = Image.open(raw_path).convert("RGB")
    actual_cols = (img.width - pad) // (cell_w + pad)
    if actual_cols > 0:
        cols = actual_cols
    draw = ImageDraw.Draw(img)
    font = load_font(26)

    for idx, (num, ts, label) in enumerate(shots):
        r = idx // cols
        c = idx % cols
        x0 = pad + c * (cell_w + pad)
        y0 = pad + r * (cell_h + pad)
        # Cell border
        draw.rectangle([x0 - 2, y0 - 2, x0 + cell_w + 1, y0 + cell_h + 1], outline=(56, 189, 248), width=3)
        # Badge
        text = f" {num}  {ts}  {label} "
        bbox = draw.textbbox((0, 0), text, font=font)
        tw = bbox[2] - bbox[0]
        th = bbox[3] - bbox[1]
        bx0 = x0 + 10
        by0 = y0 + 10
        bx1 = bx0 + tw + 16
        by1 = by0 + th + 16
        draw.rectangle([bx0, by0, bx1, by1], fill=(10, 14, 24), outline=(250, 204, 21), width=3)
        draw.text((bx0 + 8, by0 + 5), text, font=font, fill=(250, 204, 21))

    out_path = os.path.join(BASE_DIR, out_name)
    img.save(out_path, quality=92, optimize=True)
    print(f"[Stamped] {out_name} ({img.width}x{img.height}, cols={cols})")
    return img

def build_all(imgs, prefix="V5"):
    # Resize each part to uniform width 2880 so Storyboard_ALL_54.jpg is crisp & manageable
    target_w = 2880
    resized = []
    for im in imgs:
        h = int(round(im.height * (target_w / im.width)))
        resized.append(im.resize((target_w, h), Image.Resampling.LANCZOS))
    total_h = sum(im.height for im in resized) + 24 * (len(resized) - 1)
    poster = Image.new("RGB", (target_w, total_h), (8, 12, 22))
    y = 0
    for im in resized:
        poster.paste(im, (0, y))
        y += im.height + 24
    out_all = os.path.join(BASE_DIR, f"{prefix}_Storyboard_ALL_54.jpg")
    poster.save(out_all, quality=90, optimize=True)
    print(f"[Poster] {prefix}_Storyboard_ALL_54.jpg ({poster.width}x{poster.height})")

def main():
    prefix = sys.argv[1] if len(sys.argv) > 1 else "V5"
    im1 = stamp_sheet("raw1.png", SHOTS_1, f"{prefix}_Storyboard_Part1_01-24.jpg", cols=4)
    im2 = stamp_sheet("raw2.png", SHOTS_2, f"{prefix}_Storyboard_Part2_25-48.jpg", cols=4)
    im3 = stamp_sheet("raw3.png", SHOTS_3, f"{prefix}_Storyboard_Part3_49-54.jpg", cols=3)
    build_all([im1, im2, im3], prefix=prefix)

if __name__ == "__main__":
    main()
