#!/usr/bin/env bash
# Reusable script to extract scroll-scrubbed turnaround frames for Section 2.
# Usage: bash scripts/extract-portrait-frames.sh <input-video.mp4> [output-dir]
set -euo pipefail

INPUT="${1:?Usage: $0 <input-video.mp4> [output-dir]}"
OUTDIR="${2:-assets/sequences/section2}"

mkdir -p "$OUTDIR"
rm -f "$OUTDIR"/frame-*.jpg

# Remove bottom-right corner watermark if present and extract all frames as clean JPEGs.
ffmpeg -y -i "$INPUT" \
  -vf "delogo=x=1120:y=560:w=90:h=85,delogo=x=875:y=628:w=370:h=72" \
  -q:v 4 \
  -start_number 1 \
  "$OUTDIR/frame-%04d.jpg"

echo "Extracted $(ls -1 "$OUTDIR"/frame-*.jpg | wc -l) frames to $OUTDIR"
