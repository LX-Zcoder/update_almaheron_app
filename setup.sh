
#!/bin/bash

# --- Al-Mahirun Academy App Setup Script ---
# هذا السكربت مصمم للمساعدة في إعداد بيئة التطوير لمشروع أكاديمية الماهرون على نظام Linux.

# ألوان للطباعة في الطرفية
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

echo -e "${GREEN}Starting Al-Mahirun Academy App setup...${NC}"

# --- 1. التحقق من تثبيت Node.js و npm ---
echo -e "\n${YELLOW}Step 1: Checking for Node.js and npm...${NC}"
if ! command -v node &> /dev/null || ! command -v npm &> /dev/null; then
    echo "Error: Node.js and/or npm are not installed."
    echo "Please install Node.js (which includes npm) and re-run this script."
    echo "You can download it from: https://nodejs.org/"
    exit 1
fi
echo "Node.js and npm are installed."
node -v
npm -v

# --- 2. تثبيت Firebase CLI ---
echo -e "\n${YELLOW}Step 2: Checking and installing Firebase CLI...${NC}"
if ! command -v firebase &> /dev/null; then
    echo "Firebase CLI not found. Installing globally via npm..."
    if sudo npm install -g firebase-tools; then
        echo -e "${GREEN}Firebase CLI installed successfully.${NC}"
    else
        echo "Error: Failed to install Firebase CLI. Please try running 'sudo npm install -g firebase-tools' manually."
        exit 1
    fi
else
    echo "Firebase CLI is already installed."
fi
firebase --version

# --- 3. تثبيت اعتماديات المشروع ---
echo -e "\n${YELLOW}Step 3: Installing project dependencies...${NC}"
if [ -f "package.json" ]; then
    npm install
    echo -e "${GREEN}Project dependencies installed successfully.${NC}"
else
    echo "Error: package.json not found. Make sure you are in the root directory of the project."
    exit 1
fi

# --- 4. إعداد ملف متغيرات البيئة ---
echo -e "\n${YELLOW}Step 4: Setting up environment file...${NC}"
if [ ! -f ".env.local" ]; then
    echo "Creating .env.local file from .env.local.example..."
    cp .env.local.example .env.local
    echo -e "${GREEN}.env.local file created.${NC} Please fill it with your Firebase project credentials."
else
    echo ".env.local file already exists."
fi

# --- 5. تسجيل الدخول إلى Firebase ---
echo -e "\n${YELLOW}Step 5: Logging into Firebase...${NC}"
echo "A browser window will open for you to log into your Google account."
firebase login

# --- 6. ربط المشروع بـ Firebase ---
echo -e "\n${YELLOW}Step 6: Linking the project to Firebase...${NC}"
echo "Please select the Firebase project you created for this app from the list."
firebase use --add

echo -e "\n\n${GREEN}--- Setup Complete! ---${NC}"
echo -e "Your development environment is ready."
echo -e "Make sure you have filled in your Firebase project details in the ${YELLOW}.env.local${NC} file."
echo -e "To start the development server, run: ${YELLOW}npm run dev${NC}"

