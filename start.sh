#!/bin/bash
# Build Strapi if not fully built (check for admin build marker)
if [ ! -f /home/user/backend/dist/build/index.html ]; then
  cd /home/user/backend && npm run build
fi

# Start both Strapi backend and TanStack Start frontend
cd /home/user/backend && npm run develop &
cd /home/user/frontend && npm run dev &
wait
