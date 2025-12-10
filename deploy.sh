#!/bin/bash
set -e

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
NC='\033[0m' # No Color

echo -e "${GREEN}========================================${NC}"
echo -e "${GREEN}  BearMinds Website - Deploy to GitHub Pages${NC}"
echo -e "${GREEN}========================================${NC}"
echo ""

# Check we're in the right directory
if [ ! -f "package.json" ]; then
    echo -e "${RED}Error: Must run from website directory${NC}"
    exit 1
fi

# Build
echo "Building website..."
npm run build

# Deploy to GitHub Pages
echo ""
echo "Deploying to GitHub Pages..."
npx gh-pages -d dist

echo ""
echo -e "${GREEN}========================================${NC}"
echo -e "${GREEN}  Deployment complete!${NC}"
echo -e "${GREEN}========================================${NC}"
