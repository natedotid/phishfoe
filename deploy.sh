#!/bin/bash
# Build and deploy PhishFoe to S3 + CloudFront.
#
# Settings are read from the environment, with deploy.env (next to this
# script) filling in anything unset. Copy deploy.env.example to deploy.env
# to get started.
#
# Prerequisites:
#   - the AWS CLI, signed in with the permissions listed in the README
#
# Usage:
#   ./deploy.sh

set -euo pipefail

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
ENV_FILE="${SCRIPT_DIR}/deploy.env"
BUILD_DIR="./build"

# Load BUCKET, DIST_ID, FATHOM_SITE_ID and CONTACT_FORM_ENDPOINT from
# deploy.env, but only for values not already set in the environment.
if [ -f "${ENV_FILE}" ]; then
  while IFS= read -r line; do
    case "${line}" in
      '' | \#*) continue ;;
      *=*) ;;
      *) continue ;;
    esac
    key="${line%%=*}"
    value="${line#*=}"
    if [ -z "${!key:-}" ]; then
      printf -v "${key}" '%s' "${value}"
    fi
  done < "${ENV_FILE}"
fi

BUCKET="${BUCKET:-}"
DIST_ID="${DIST_ID:-}"
FATHOM_SITE_ID="${FATHOM_SITE_ID:-}"
CONTACT_FORM_ENDPOINT="${CONTACT_FORM_ENDPOINT:-}"

if [ -z "${BUCKET}" ] || [ -z "${DIST_ID}" ]; then
  echo "Missing BUCKET or DIST_ID. Copy deploy.env.example to deploy.env next to this script and fill in the values, or set them in the environment." >&2
  exit 1
fi

# Build-time config: the Fathom site ID and the contact form endpoint are
# baked into the site at build time.
export VITE_FATHOM_SITE_ID="${FATHOM_SITE_ID}"
export VITE_CONTACT_FORM_ENDPOINT="${CONTACT_FORM_ENDPOINT}"
if [ -z "${FATHOM_SITE_ID}" ]; then
  echo "No Fathom site ID set: building without analytics."
fi
if [ -z "${CONTACT_FORM_ENDPOINT}" ]; then
  echo "No contact form endpoint set: building without the contact form."
fi

GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

echo -e "${YELLOW}Cleaning .DS_Store files...${NC}"
find . -name ".DS_Store" -type f -delete 2>/dev/null || true

echo -e "${YELLOW}Building PhishFoe...${NC}"
npm run build

echo -e "${YELLOW}Removing .DS_Store from build output...${NC}"
find "${BUILD_DIR}" -name ".DS_Store" -type f -delete 2>/dev/null || true

echo -e "${YELLOW}Uploading to S3 (${BUCKET})...${NC}"
aws s3 sync "${BUILD_DIR}" "s3://${BUCKET}" --delete --quiet

echo -e "${YELLOW}Setting cache headers...${NC}"
# CloudFront invalidations never reach client-side caches (browsers, app
# WebViews). Objects uploaded without headers fall back to heuristic
# caching, which can serve a stale stylesheet against a fresh page.
# Vite content-hashes everything under _app/immutable/, so those can be
# cached forever; HTML, sw.js, manifest, and icons must revalidate.
while IFS= read -r -d '' f; do
  key="${f#"${BUILD_DIR}"/}"
  case "${key}" in
    *_app/immutable/*) cc="public, max-age=31536000, immutable" ;;
    *)                 cc="max-age=0, must-revalidate" ;;
  esac
  aws s3 cp "${f}" "s3://${BUCKET}/${key}" --cache-control "${cc}" --quiet
done < <(find "${BUILD_DIR}" -type f -print0)

echo -e "${YELLOW}Invalidating CloudFront cache...${NC}"
aws cloudfront create-invalidation \
  --distribution-id "${DIST_ID}" \
  --paths "/*" \
  --query 'Invalidation.Id' --output text | xargs -I{} echo "   Invalidation ID: {}"

echo ""
echo -e "${GREEN}Deployed to s3://${BUCKET}${NC}"
