#!/bin/bash

# SpeechAI Quick Start Script
# This script sets up and runs the complete TTS platform

set -e

echo "🎙️  Welcome to SpeechAI!"
echo "================================"

# Colors
GREEN='\033[0;32m'
BLUE='\033[0;34m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# Check prerequisites
echo -e "\n${BLUE}Checking prerequisites...${NC}"

# Check Node.js
if ! command -v node &> /dev/null; then
    echo -e "${YELLOW}Node.js not found. Please install Node.js 18+${NC}"
    exit 1
fi
echo -e "${GREEN}✓ Node.js $(node -v)${NC}"

# Check Python
if ! command -v python3 &> /dev/null; then
    echo -e "${YELLOW}Python 3 not found. Please install Python 3.10+${NC}"
    exit 1
fi
echo -e "${GREEN}✓ Python $(python3 --version)${NC}"

# Setup Frontend
echo -e "\n${BLUE}Setting up frontend...${NC}"
cd awesome_webui
npm install
echo -e "${GREEN}✓ Frontend dependencies installed${NC}"

# Setup Backend
echo -e "\n${BLUE}Setting up backend...${NC}"
cd ../tools/server/tts_api

if [ ! -d "venv" ]; then
    python3 -m venv venv
    echo -e "${GREEN}✓ Virtual environment created${NC}"
fi

source venv/bin/activate 2>/dev/null || . venv/Scripts/activate

pip install -q -r requirements.txt
echo -e "${GREEN}✓ Backend dependencies installed${NC}"

# Ask user preference
echo -e "\n${BLUE}How would you like to run the application?${NC}"
echo "1) Development mode (separate terminals)"
echo "2) Docker Compose (recommended)"
read -p "Enter choice (1 or 2): " choice

if [ "$choice" = "2" ]; then
    echo -e "\n${BLUE}Starting with Docker Compose...${NC}"
    cd ../../..
    docker-compose -f docker-compose.tts.yml up
else
    echo -e "\n${GREEN}Starting development servers...${NC}"
    echo -e "${YELLOW}Open two terminals:${NC}"
    echo -e "Terminal 1 (Backend): cd tools/server/tts_api && source venv/bin/activate && python main.py"
    echo -e "Terminal 2 (Frontend): cd awesome_webui && npm run dev"
    echo -e "\n${BLUE}Frontend will be available at: ${GREEN}http://localhost:5173${NC}"
    echo -e "${BLUE}Backend API docs at: ${GREEN}http://localhost:8000/docs${NC}"
fi
