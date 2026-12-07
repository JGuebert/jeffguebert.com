#!/usr/bin/env bash
# Prepare trip photos for a Wrapped page.
#
#   scripts/prep-photos.sh <year> <trip-slug> photo1.jpg photo2.heic ...
#
# For each photo, writes two WebP files into
# public/wrapped/<year>/img/<trip-slug>/:
#   <name>.webp        full size, longest edge 1800px (for the lightbox)
#   <name>-thumb.webp  longest edge 720px (for the gallery grid)
# Photos are rotated upright, then ALL metadata (EXIF, GPS location,
# camera info) is stripped. Prints lines to paste into that trip's
# `photos` array in data.js; fill in the alt text.
#
# Requires ImageMagick (brew install imagemagick / apt install imagemagick).
# HEIC input needs ImageMagick built with libheif (Homebrew's is).
set -euo pipefail

if [ $# -lt 3 ]; then
  sed -n '2,15p' "$0" | sed 's/^# \{0,1\}//'
  exit 1
fi

year=$1; slug=$2; shift 2

if command -v magick >/dev/null 2>&1; then IM=magick
elif command -v convert >/dev/null 2>&1; then IM=convert
else echo "ImageMagick not found." >&2; exit 1
fi

root=$(cd "$(dirname "$0")/.." && pwd)
out="$root/public/wrapped/$year/img/$slug"
mkdir -p "$out"

echo "// Paste into the trip's photos array in public/wrapped/$year/data.js"
for src in "$@"; do
  base=$(basename "${src%.*}" | tr '[:upper:] ' '[:lower:]-' | tr -cd 'a-z0-9_-')
  "$IM" "$src" -auto-orient -strip -resize '1800x1800>' -quality 82 "$out/$base.webp"
  "$IM" "$src" -auto-orient -strip -resize '720x720>'   -quality 78 "$out/$base-thumb.webp"
  url="/wrapped/$year/img/$slug/$base"
  printf "{ src: '%s.webp', thumb: '%s-thumb.webp', alt: 'TODO', caption: '' },\n" "$url" "$url"
done
echo "Wrote $(($# * 2)) files to ${out#$root/}" >&2
