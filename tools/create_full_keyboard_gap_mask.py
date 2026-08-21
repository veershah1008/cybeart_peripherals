"""Create the lighting mask for the full-size Nighthawk keyboard product image."""

from pathlib import Path

import cv2
import numpy as np
from PIL import Image


ASSETS = Path(__file__).resolve().parents[1] / "tauri-ui" / "src" / "assets"
SOURCE = ASSETS / "Nighthawk Full Keyboard.jpg"
OUTPUT = ASSETS / "nighthawk-full-gap-mask.png"


def main() -> None:
    image = cv2.imread(str(SOURCE), cv2.IMREAD_COLOR)
    if image is None:
        raise FileNotFoundError(SOURCE)

    # Match the crop used by create_full_keyboard_image.py so both assets
    # stack precisely in the lighting preview.
    x1, y1, x2, y2 = 33, 241, 689, 477
    keyboard = image[y1:y2, x1:x2]

    # keyboard-gap-mask.png is an inverted-luminance alpha mask. Reusing the
    # same treatment retains the photo's real key shapes and gaps, instead of
    # approximating them with rectangles or thresholded contours.
    gray = cv2.cvtColor(keyboard, cv2.COLOR_BGR2GRAY)
    alpha = cv2.GaussianBlur(255 - gray, (3, 3), 0)
    rgba = np.dstack((np.full_like(alpha, 255), np.full_like(alpha, 255), np.full_like(alpha, 255), alpha))
    Image.fromarray(rgba, "RGBA").save(OUTPUT)
    print(OUTPUT)


if __name__ == "__main__":
    main()
