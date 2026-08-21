"""Extract the full-size keyboard without removing its white key details."""

from pathlib import Path

import cv2
import numpy as np
from PIL import Image, ImageFilter


ASSETS = Path(__file__).resolve().parents[1] / "tauri-ui" / "src" / "assets"
SOURCE = ASSETS / "Nighthawk Full Keyboard.jpg"
OUTPUT = ASSETS / "nighthawk-full-transparent.png"

# Matches the crop used by create_full_keyboard_gap_mask.py.
CROP = (33, 241, 689, 477)
BACKGROUND_WHITE_THRESHOLD = 238


def main() -> None:
    source = np.array(Image.open(SOURCE).convert("RGB"))
    left, top, right, bottom = CROP
    keyboard = source[top:bottom, left:right]

    # Only delete near-white pixels that are connected to the outer edge of
    # the image. White legends and bright keycaps are enclosed by the keyboard
    # body, so they remain fully opaque.
    near_white = np.all(keyboard >= BACKGROUND_WHITE_THRESHOLD, axis=2).astype(np.uint8)
    _, labels = cv2.connectedComponents(near_white, connectivity=8)
    edge_labels = np.unique(
        np.concatenate((labels[0], labels[-1], labels[:, 0], labels[:, -1]))
    )
    background = np.isin(labels, edge_labels)
    alpha = np.where(background, 0, 255).astype(np.uint8)
    extracted = Image.fromarray(np.dstack((keyboard, alpha)), "RGBA")

    # The source photo is small for a large on-screen device card. Upscaling
    # with a light sharpen keeps its existing detail clean on high-DPI screens.
    scale = 2
    extracted = extracted.resize(
        (extracted.width * scale, extracted.height * scale),
        Image.Resampling.LANCZOS,
    ).filter(ImageFilter.UnsharpMask(radius=1.1, percent=115, threshold=3))
    extracted.save(OUTPUT)
    print(OUTPUT)


if __name__ == "__main__":
    main()
