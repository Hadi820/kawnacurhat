#!/bin/bash

# ============================================
# PUSH TO GITHUB - SAFE SCRIPT
# Script untuk push project ke GitHub dengan aman
# ============================================

echo "🚀 Kawan Curhat - Push to GitHub"
echo "=================================="
echo ""

# Colors
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# 1. Check if .env files exist
echo "📋 Step 1: Checking sensitive files..."
if [ -f ".env" ] || [ -f ".env.local" ]; then
    echo -e "${YELLOW}⚠️  Warning: .env files found${NC}"
    echo "   These files will NOT be committed (protected by .gitignore)"
else
    echo -e "${GREEN}✅ No .env files found${NC}"
fi
echo ""

# 2. Check .gitignore
echo "📋 Step 2: Verifying .gitignore..."
if grep -q ".env" .gitignore && grep -q "node_modules" .gitignore; then
    echo -e "${GREEN}✅ .gitignore configured correctly${NC}"
else
    echo -e "${RED}❌ .gitignore not configured properly${NC}"
    exit 1
fi
echo ""

# 3. Initialize git if needed
echo "📋 Step 3: Initializing git..."
if [ ! -d ".git" ]; then
    git init
    echo -e "${GREEN}✅ Git initialized${NC}"
else
    echo -e "${GREEN}✅ Git already initialized${NC}"
fi
echo ""

# 4. Add remote
echo "📋 Step 4: Adding remote repository..."
if git remote | grep -q "origin"; then
    echo -e "${YELLOW}⚠️  Remote 'origin' already exists${NC}"
    echo "   Current remote:"
    git remote -v
else
    git remote add origin https://github.com/nopianhadii819-eng/kawancuhrat.git
    echo -e "${GREEN}✅ Remote added${NC}"
fi
echo ""

# 5. Add files
echo "📋 Step 5: Adding files..."
git add .
echo -e "${GREEN}✅ Files added${NC}"
echo ""

# 6. Show status
echo "📋 Step 6: Checking status..."
echo "Files to be committed:"
git status --short
echo ""

# 7. Check for sensitive files in staging
echo "📋 Step 7: Checking for sensitive files..."
if git diff --cached --name-only | grep -E "\.env$|\.env\.local$|\.env\.production$"; then
    echo -e "${RED}❌ ERROR: Sensitive files detected in staging!${NC}"
    echo "   Please remove them before committing"
    exit 1
else
    echo -e "${GREEN}✅ No sensitive files in staging${NC}"
fi
echo ""

# 8. Commit
echo "📋 Step 8: Creating commit..."
read -p "Enter commit message (or press Enter for default): " commit_msg
if [ -z "$commit_msg" ]; then
    commit_msg="Initial commit: Kawan Curhat website with Supabase integration"
fi
git commit -m "$commit_msg"
echo -e "${GREEN}✅ Commit created${NC}"
echo ""

# 9. Set branch to main
echo "📋 Step 9: Setting branch to main..."
git branch -M main
echo -e "${GREEN}✅ Branch set to main${NC}"
echo ""

# 10. Push
echo "📋 Step 10: Pushing to GitHub..."
echo -e "${YELLOW}⚠️  This will push to: https://github.com/nopianhadii819-eng/kawancuhrat.git${NC}"
read -p "Continue? (y/n): " confirm
if [ "$confirm" = "y" ] || [ "$confirm" = "Y" ]; then
    git push -u origin main
    echo ""
    echo -e "${GREEN}✅ Successfully pushed to GitHub!${NC}"
    echo ""
    echo "🎉 Done! Your project is now on GitHub"
    echo "   Repository: https://github.com/nopianhadii819-eng/kawancuhrat"
else
    echo -e "${YELLOW}⚠️  Push cancelled${NC}"
fi
echo ""

# 11. Next steps
echo "📝 Next Steps:"
echo "   1. Visit: https://github.com/nopianhadii819-eng/kawancuhrat"
echo "   2. Setup deployment (Vercel/Netlify)"
echo "   3. Add GitHub Secrets for CI/CD"
echo "   4. Invite collaborators (if needed)"
echo ""
echo "⚠️  IMPORTANT:"
echo "   - Never commit .env files"
echo "   - Keep credentials secure"
echo "   - Review code before pushing"
echo ""
