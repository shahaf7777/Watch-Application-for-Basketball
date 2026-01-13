# Quick Guide: Enable GitHub Pages (Step-by-Step)

## If you can't find "Pages" in Settings, follow these steps:

### Step 1: Make sure your repository is PUBLIC
1. Go to your repository
2. Click **"Settings"** (top menu)
3. Scroll all the way down to **"Danger Zone"**
4. If it says "Change visibility" → Click it → Make it **Public**
5. Free GitHub Pages only works with Public repositories

### Step 2: Navigate to Pages Settings

**Method 1: Through Settings Menu**
1. In your repository, click **"Settings"** (top menu bar)
2. Look in the **LEFT SIDEBAR** (not the main content area)
3. Scroll down the left sidebar
4. Find **"Pages"** - it's usually under sections like:
   - Code and automation
   - Security
   - Pages ← **HERE IT IS!**

**Method 2: Direct URL**
1. Replace `YOUR_USERNAME` and `REPO_NAME` in this URL:
   ```
   https://github.com/YOUR_USERNAME/REPO_NAME/settings/pages
   ```
2. Example: If your username is `john` and repo is `basketball-tracker`:
   ```
   https://github.com/john/basketball-tracker/settings/pages
   ```
3. Paste this URL in your browser

### Step 3: Configure Pages
Once you're on the Pages settings page:

1. Under **"Source"** or **"Build and deployment"**:
   - **Branch**: Select **"main"** from dropdown
   - **Folder**: Select **"/ (root)"** from dropdown
   
2. Click the **"Save"** button

3. Wait 2-5 minutes

4. You'll see a green box with your URL:
   ```
   ✅ Your site is published at https://YOUR_USERNAME.github.io/REPO_NAME/
   ```

### Visual Guide (What to Look For):

```
Repository Page
├── Code (tab)
├── Issues (tab)
├── Pull requests (tab)
├── Actions (tab)
├── Settings (tab) ← CLICK HERE
│   └── Left Sidebar:
│       ├── General
│       ├── Access
│       ├── Secrets
│       ├── ...
│       ├── Pages ← LOOK FOR THIS IN LEFT SIDEBAR
│       ├── Security
│       └── ...
```

### Common Issues:

**"I don't see Settings tab"**
- Make sure you're logged in
- Make sure you're the owner of the repository
- Try refreshing the page

**"I see Settings but no Pages option"**
- Make sure repository is Public (not Private)
- Try the direct URL method above
- Make sure you've uploaded at least one file to the repository

**"Pages option is grayed out"**
- Your repository might be Private → Make it Public
- You might not have admin access → Check repository permissions

### Still Having Trouble?

Try this alternative: **Use Netlify instead** (much easier!)
1. Go to https://www.netlify.com
2. Sign up (free)
3. Drag and drop your folder
4. Done in 30 seconds!

See `DEPLOY_GUIDE.md` for Netlify instructions.
