#!/bin/bash

# Real Estate Platform - Quick Start Setup Script
# This script automates the initial setup process

echo "========================================="
echo "Real Estate Platform - Quick Setup"
echo "========================================="
echo ""

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo -e "${RED}Error: Node.js is not installed${NC}"
    echo "Please install Node.js from https://nodejs.org/"
    exit 1
fi

# Check if MongoDB is installed
if ! command -v mongod &> /dev/null; then
    echo -e "${YELLOW}Warning: MongoDB CLI not found${NC}"
    echo "Make sure MongoDB is installed and running"
    echo "Visit: https://www.mongodb.com/docs/manual/installation/"
fi

echo -e "${GREEN}✓${NC} Node.js version: $(node --version)"
echo -e "${GREEN}✓${NC} NPM version: $(npm --version)"
echo ""

# Step 1: Environment Setup
echo "Step 1/5: Setting up environment variables..."
if [ ! -f .env ]; then
    cp .env.example .env
    echo -e "${GREEN}✓${NC} .env file created"
    echo -e "${YELLOW}⚠${NC}  Please edit .env file with your configuration"
else
    echo -e "${YELLOW}⚠${NC}  .env file already exists, skipping..."
fi
echo ""

# Step 2: Install dependencies
echo "Step 2/5: Installing backend dependencies..."
npm install --silent
echo -e "${GREEN}✓${NC} Backend dependencies installed"
echo ""

echo "Step 3/5: Installing frontend dependencies..."
cd client
npm install --silent
cd ..
echo -e "${GREEN}✓${NC} Frontend dependencies installed"
echo ""

# Step 3: Create upload directories
echo "Step 4/5: Creating upload directories..."
mkdir -p server/uploads/properties
mkdir -p server/uploads/agents
echo -e "${GREEN}✓${NC} Upload directories created"
echo ""

# Step 4: MongoDB Check
echo "Step 5/5: Checking MongoDB connection..."
echo ""
echo "Starting MongoDB check..."
sleep 2

# Try to connect to MongoDB
node -e "
const mongoose = require('mongoose');
require('dotenv').config();

mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/realestate_db')
  .then(() => {
    console.log('${GREEN}✓${NC} MongoDB connection successful');
    process.exit(0);
  })
  .catch((err) => {
    console.log('${RED}✗${NC} MongoDB connection failed');
    console.log('Error:', err.message);
    console.log('');
    console.log('Make sure MongoDB is running:');
    console.log('  sudo systemctl start mongod (Linux)');
    console.log('  brew services start mongodb-community (Mac)');
    console.log('  net start MongoDB (Windows)');
    process.exit(1);
  });
" 2>/dev/null

if [ $? -eq 0 ]; then
    echo ""
    echo "========================================="
    echo -e "${GREEN}Setup Complete!${NC}"
    echo "========================================="
    echo ""
    echo "Next steps:"
    echo ""
    echo "1. Seed the database with sample data:"
    echo "   ${YELLOW}node seed.js${NC}"
    echo ""
    echo "2. Start the development server:"
    echo "   ${YELLOW}npm run dev${NC}"
    echo ""
    echo "3. Access the application:"
    echo "   Frontend: ${YELLOW}http://localhost:3000${NC}"
    echo "   Backend API: ${YELLOW}http://localhost:5000${NC}"
    echo "   Admin Panel: ${YELLOW}http://localhost:3000/admin${NC}"
    echo ""
    echo "4. Default Admin Login:"
    echo "   Email: ${YELLOW}admin@realestate.com${NC}"
    echo "   Password: ${YELLOW}Admin@123456${NC}"
    echo ""
    echo -e "${RED}⚠  Remember to change the admin password!${NC}"
    echo ""
    echo "For more information, check README.md and ADMIN_GUIDE.md"
    echo "========================================="
else
    echo ""
    echo "========================================="
    echo -e "${RED}Setup Incomplete${NC}"
    echo "========================================="
    echo ""
    echo "Please fix the MongoDB connection issue and try again."
    echo ""
    echo "You can still:"
    echo "1. Review the .env file configuration"
    echo "2. Start MongoDB manually"
    echo "3. Run this script again"
    echo ""
fi
