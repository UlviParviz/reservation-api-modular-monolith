#!/bin/sh
set -e

echo "Running production migrations..."
npm run migrate:prod

echo "Starting server..."
npm run start