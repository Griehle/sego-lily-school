#!/bin/sh
# Runs the content seed during a Vercel build when SEED_ON_BUILD=1.
# Remove the variable after one successful deploy. Safe to re-run: pages and images are upserted.
[ "$SEED_ON_BUILD" = "1" ] || exit 0
if [ -z "$BLOB_READ_WRITE_TOKEN" ]; then
  echo "SEED_ON_BUILD is set but BLOB_READ_WRITE_TOKEN is missing; refusing to seed (images would not be stored)." >&2
  exit 1
fi
echo "Seeding content..."
pnpm seed settings home preschool kindergarden-1st afterschool summer-camps-1 fridays-on-the-farm about staff our-days history calendar connect
