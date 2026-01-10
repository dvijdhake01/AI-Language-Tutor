#!/usr/bin/env bash
# Simple script to zip the project directory into language-tutor.zip
# Run from the repository root.
set -e
OUT="language-tutor.zip"
echo "Creating ${OUT} ..."
# Exclude node_modules to keep zip small
zip -r "${OUT}" . -x "*/node_modules/*" -x "*.DS_Store"
echo "Created ${OUT}"
