import cv2
import numpy as np

# Load original and cutout
orig = cv2.imread('src/assets/KeralaAerialView.jpg')
cutout = cv2.imread('src/assets/upscalemedia-transformed.png', cv2.IMREAD_UNCHANGED)

if orig is None or cutout is None:
    print("Error loading images")
    exit(1)

# Extract RGB from cutout for template matching
cutout_rgb = cutout[:,:,:3]

# Template matching to find the exact offset
result = cv2.matchTemplate(orig, cutout_rgb, cv2.TM_CCOEFF_NORMED)
min_val, max_val, min_loc, max_loc = cv2.minMaxLoc(result)

top_left = max_loc
print(f"Match found at: {top_left} with confidence {max_val}")

# Create a new blank transparent image of the original size
h, w = orig.shape[:2]
new_cutout = np.zeros((h, w, 4), dtype=np.uint8)

# Paste the cutout into the new image at the found offset
ch, cw = cutout.shape[:2]
x, y = top_left
new_cutout[y:y+ch, x:x+cw] = cutout

# Save the perfectly aligned image
cv2.imwrite('src/assets/aligned-cutout.png', new_cutout)
print("Saved aligned-cutout.png")
