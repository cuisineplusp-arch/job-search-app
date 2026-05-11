# 🚀 Git Setup Script - Run after Git installation

# 1. Initialize Git repository
git init

# 2. Configure Git (replace with your info)
git config --global user.name "Your Name"
git config --global user.email "your.email@example.com"

# 3. Add all files
git add .

# 4. First commit
git commit -m "feat: initial project setup with smart CV matching

- Add comprehensive project documentation
- Create backend scaffold (Express.js)
- Create frontend scaffold (React + Vite)
- Setup project structure for 8-week MVP
- Include feature specs for profile + intelligent matching"

# 5. Create main branch
git branch -M main

# 6. Add remote (you'll need to create GitHub repo first)
# git remote add origin https://github.com/YOUR_USERNAME/job-search-app.git

# 7. Push to GitHub
# git push -u origin main

echo "✅ Git setup complete!"
echo "Next: Create GitHub repo and run the remote commands above"