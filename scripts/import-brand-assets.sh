#!/usr/bin/env bash
# Copies and resizes brand assets from the Composure Art folder into the site.
# macOS only (uses sips). Run: npm run import-assets
# Override the source with BRAND_DIR=/path/to/Composure\ Art
set -euo pipefail

ROOT="$(cd "$(dirname "$0")/.." && pwd)"
BRAND="${BRAND_DIR:-$ROOT/../..}"
PUB="$ROOT/public"
PRINTS="$ROOT/assets/prints"
mkdir -p "$PUB/brand" "$PUB/models" "$PUB/products/photos" "$PRINTS"

# Long edge of an image, so we only ever shrink (sips -Z also enlarges).
edge() { sips -g pixelWidth -g pixelHeight "$1" | awk '/pixel/{m=($2>m)?$2:m} END{print m}'; }
fit() { local max="$1" src="$2"; [ "$(edge "$src")" -gt "$max" ] && echo "-Z $max" || true; }
# jpg <src> <dest> [maxEdge]
jpg() { sips $(fit "${3:-2000}" "$BRAND/$1") -s format jpeg -s formatOptions 80 "$BRAND/$1" --out "$2" >/dev/null; }
# png <src> <dest> [maxEdge]
png() { sips $(fit "${3:-1200}" "$BRAND/$1") -s format png "$BRAND/$1" --out "$2" >/dev/null; }

# Brand marks
png "Website Logo Red.png" "$PUB/brand/signature-red.png" 1400
png "Finalized/woven label.png" "$PUB/brand/woven-label.png" 600
png "packaging designs/black.png" "$PUB/brand/packaging-label.png" 1400
png "packaging designs/Packaging design V1.png" "$PUB/brand/packaging-v1.png" 1400
jpg "openart-image_97sO79Il_1767916674188_raw.jpg" "$PUB/brand/keychains.jpg"
jpg "videos/ai/openart-image_1lhiwb3Z_1767916669570_raw.jpg" "$PUB/brand/keychain-leather.jpg"

# Models (AI campaign imagery)
M="models/openart-download-images"
V="videos/ai"
jpg "$M/openart-image_-wQwkexF_1768524103952_raw.jpg" "$PUB/models/stairs-purpose-split.jpg"
jpg "$M/openart-image__khWr89Z_1768524094742_raw.jpg" "$PUB/models/stairs-sand.jpg"
jpg "$M/openart-image_54VWqbbo_1768524015386_raw.jpg" "$PUB/models/library-purpose-back.jpg"
jpg "$M/openart-image_9aa__38T_1768523196799_raw.jpg" "$PUB/models/library-sand.jpg"
jpg "$M/openart-image_puA_wJxo_1768523197800_raw.jpg" "$PUB/models/library-sand-books.jpg"
jpg "$M/openart-image_KuVspzVE_1768523268750_raw.jpg" "$PUB/models/library-window.jpg"
jpg "$M/openart-image_Yqd0QXCJ_1768523264135_raw.jpg" "$PUB/models/library-reading-room.jpg"
jpg "$M/openart-image_DKz612lF_1768523449211_raw.jpg" "$PUB/models/group-five.jpg" 2304
jpg "$M/openart-image_aKZXt7MG_1768523555620_raw.jpg" "$PUB/models/group-hall.jpg" 2304
jpg "$M/openart-image_4_T8JdWr_1768523563171_raw.jpg" "$PUB/models/group-hall-front.jpg" 2304
jpg "$M/openart-image_MvIbJZxc_1768523067645_raw.jpg" "$PUB/models/gym-black.jpg"
jpg "$M/openart-image_Tg2CtgGb_1768523056642_raw.jpg" "$PUB/models/gym-purpose-split.jpg"
jpg "$M/openart-image_nVH-T5aT_1768523059400_raw.jpg" "$PUB/models/gym-black-bar.jpg"
jpg "$M/openart-image__uNHVtvj_1768524256879_raw.jpg" "$PUB/models/gym-sand.jpg"
jpg "$M/openart-image_oZm3weHx_1768524247336_raw.jpg" "$PUB/models/warehouse-sand.jpg"
jpg "$V/openart-image_09_fBbdV_1767919127264_raw.jpg" "$PUB/models/rooftop-sand-front.jpg"
jpg "$V/openart-image_7ye7Linb_1767919126648_raw.jpg" "$PUB/models/rooftop-layered.jpg"
jpg "$V/openart-image_Sfo3K0XR_1767919127905_raw.jpg" "$PUB/models/rooftop-purpose-back.jpg"
jpg "$V/openart-image_XMamuAyW_1767919126310_raw.jpg" "$PUB/models/rooftop-purpose-wide.jpg"
jpg "$V/openart-image_DMiMLwkT_1767919482053_raw.jpg" "$PUB/models/garage-navy.jpg"
jpg "$V/openart-image_TCHTTDj8_1767919482713_raw.jpg" "$PUB/models/garage-navy-back.jpg"

# Product mockups (planning-stage photography)
P="$PUB/products/photos"
jpg "Mockups/The Crowd 1 Mockup.jpg" "$P/the-crowd-model.jpg" 1600
jpg "Mockups/The Crowd 1 Mockup (1).jpg" "$P/the-crowd-flat.jpg" 1600
jpg "Mockups/The Crowd 3 Mockup.jpg" "$P/the-crowd-logo-front.jpg" 1600
jpg "Mockups/The Crowd 3 Mockup (1).jpg" "$P/the-crowd-logo-sunset.jpg" 1600
jpg "Mockups/Artboard 4 Mockup.jpg" "$P/ballerina-hoodie-black.jpg" 1600
jpg "Mockups/Artboard 5 Mockup.jpg" "$P/ballerina-hoodie-white.jpg" 1600
jpg "Mockups/Artboard 5 Mockup (1).jpg" "$P/ball-hoodie-white-sky.jpg" 1600
jpg "Mockups/Artboard 5 Mockup (2).jpg" "$P/ball-hoodie-white-wall.jpg" 1600
jpg "Mockups/Artboard 7 Mockup.jpg" "$P/ball-hoodie-black-model.jpg" 1600
jpg "Mockups/Artboard 7 Mockup (1).jpg" "$P/ball-hoodie-black.jpg" 1600
jpg "Mockups/Artboard 6 Mockup.jpg" "$P/ball-tee-black.jpg" 1600
jpg "Mockups/t-shirt.jpg" "$P/ball-tee-white.jpg" 1600
jpg "Mockups/Artboard 4 Mockup (1).jpg" "$P/mark-tee-black.jpg" 1600
jpg "Mockups/Onward And Upward 1 Mockup.jpg" "$P/onward-hoodie-black.jpg" 1600
jpg "Mockups/Christmas Hoodie Illustration Nostalgic Retro Style Mockup.jpg" "$P/stay-composed-hoodie.jpg" 1600
jpg "Mockups/Christmas Hoodie Illustration Nostalgic Retro Style Mockup (1).jpg" "$P/stay-composed-tee.jpg" 1600
jpg "Finalized/Apollo god/Black/mockup_black_t-shirt_back.jpeg" "$P/apollo-tee-black.jpg" 1600
jpg "Finalized/Apollo god/White/mockup_black_t-shirt_back.jpeg" "$P/apollo-tee-white.jpg" 1600

# Print artwork, used only to composite garment cutouts (not served)
TMP="$(mktemp -d)"
unzip -q -o "$BRAND/July 25/Stay Positive T-Shirt PNGs.zip" -d "$TMP"
sips -Z 1400 "$TMP/5.png" --out "$PRINTS/find-your-purpose-white.png" >/dev/null
sips -Z 1400 "$TMP/1.png" --out "$PRINTS/did-it-white.png" >/dev/null
sips -Z 1400 "$TMP/3.png" --out "$PRINTS/did-it-black.png" >/dev/null
sips -Z 1400 "$TMP/2.png" --out "$PRINTS/wordmark-white.png" >/dev/null
sips -Z 1400 "$TMP/4.png" --out "$PRINTS/wordmark-black.png" >/dev/null
rm -rf "$TMP"
png "Finalized/Ballerina Chaos Line/Artboard 4.png" "$PRINTS/ballerina-light.png"
png "Finalized/Ballerina Chaos Line/Artboard 5.png" "$PRINTS/ballerina-dark.png"
png "Finalized/Ball Collection/high dpi/Artboard 6.png" "$PRINTS/ball-light.png"
png "Finalized/Ball Collection/high dpi/Artboard 5.png" "$PRINTS/ball-dark.png"
png "Finalized/Apollo god/Black/Black.png" "$PRINTS/apollo-light.png"
png "Finalized/Apollo god/White/Untitled_Artwork.png" "$PRINTS/apollo-dark.png"
png "Finalized/The Crowd 2/The Crowd 1.png" "$PRINTS/the-crowd.png"
png "Finalized/The Crowd 2/The Crowd 3.png" "$PRINTS/wordmark-red.png"
png "Finalized/Onward And Upward/Onward And Upward 1.png" "$PRINTS/onward-light.png"
png "Finalized/Embroidered Art/Artboard 4.png" "$PRINTS/mark-light.png"
png "Finalized/Embroidered Art/Artboard 3.png" "$PRINTS/mark-dark.png"
png "Finalized/Embroidered Art/Feminine Embroidered Hats - Flower Girl.png" "$PRINTS/script-dark.png"
png "Finalized/Embroidered Art/Feminine Embroidered Hats - Flower Girl 1.png" "$PRINTS/script-light.png"
png "Finalized/Christmas Hoodie Illustration Nostalgic Retro Style/Christmas Hoodie Illustration Nostalgic Retro Style.png" "$PRINTS/stay-composed-holiday.png"

echo "Imported brand assets into public/ and assets/prints/"
