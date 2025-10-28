#!/bin/bash

# Pride of Casa Grande Website Deployment Script
# Usage: ./deploy.sh [environment]
# Environments: dev, staging, production

set -e

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

# Default environment
ENVIRONMENT=${1:-staging}

echo -e "${BLUE}🎵 Pride of Casa Grande Website Deployment${NC}"
echo -e "${BLUE}==============================================${NC}"
echo

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo -e "${RED}❌ Node.js is not installed${NC}"
    exit 1
fi

# Check if npm is installed
if ! command -v npm &> /dev/null; then
    echo -e "${RED}❌ npm is not installed${NC}"
    exit 1
fi

echo -e "${YELLOW}🔧 Environment: ${ENVIRONMENT}${NC}"
echo -e "${YELLOW}📅 Date: $(date)${NC}"
echo

# Install dependencies
echo -e "${BLUE}📦 Installing dependencies...${NC}"
npm install --silent

# Run build
echo -e "${BLUE}🏗️  Building website...${NC}"
node build.js

# Run tests if they exist
if [ -f "test.js" ]; then
    echo -e "${BLUE}🧪 Running tests...${NC}"
    node test.js
else
    echo -e "${YELLOW}⚠️  No tests found, skipping${NC}"
fi

# Check if dist directory exists
if [ ! -d "dist" ]; then
    echo -e "${RED}❌ Build failed - dist directory not found${NC}"
    exit 1
fi

echo
echo -e "${GREEN}✅ Build completed successfully!${NC}"
echo

# Deployment based on environment
case $ENVIRONMENT in
    "dev")
        echo -e "${BLUE}🚀 Deploying to development...${NC}"
        # Local development server
        if command -v python3 &> /dev/null; then
            echo -e "${GREEN}📡 Starting local server on http://localhost:8000${NC}"
            cd dist && python3 -m http.server 8000
        elif command -v python &> /dev/null; then
            echo -e "${GREEN}📡 Starting local server on http://localhost:8000${NC}"
            cd dist && python -m SimpleHTTPServer 8000
        else
            echo -e "${YELLOW}⚠️  Python not found, please serve the dist directory manually${NC}"
        fi
        ;;
    "staging")
        echo -e "${BLUE}🚀 Deploying to staging...${NC}"
        # Example staging deployment - replace with your staging deployment command
        echo -e "${YELLOW}📁 Files ready in ./dist directory${NC}"
        echo -e "${YELLOW}🔄 Upload to staging server${NC}"
        ;;
    "production")
        echo -e "${BLUE}🚀 Deploying to production...${NC}"
        # Example production deployment - replace with your production deployment command
        echo -e "${YELLOW}📁 Files ready in ./dist directory${NC}"
        echo -e "${YELLOW}🔄 Upload to production server${NC}"
        ;;
    *)
        echo -e "${RED}❌ Unknown environment: ${ENVIRONMENT}${NC}"
        echo -e "${YELLOW}Usage: ./deploy.sh [dev|staging|production]${NC}"
        exit 1
        ;;
esac

echo
echo -e "${GREEN}🎉 Deployment completed!${NC}"
echo -e "${GREEN}🌐 The Pride of Casa Grande website is live!${NC}"