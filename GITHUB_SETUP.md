# How to Add Your App to GitHub

Follow these steps to upload your Basketball Tracker app to GitHub and make it accessible on mobile.

## Step 1: Create a GitHub Account

1. Go to https://github.com
2. Click "Sign up" if you don't have an account
3. Complete the registration

## Step 2: Create a New Repository

1. After logging in, click the **"+"** icon in the top right corner
2. Select **"New repository"**
3. Fill in the details:
   - **Repository name**: `basketball-tracker` (or any name you like)
   - **Description**: "Basketball Player Time Tracker App"
   - **Visibility**: Choose **Public** (required for free GitHub Pages)
   - **DO NOT** check "Initialize with README" (we'll add files manually)
4. Click **"Create repository"**

## Step 3: Upload Your Files

### Option A: Using GitHub Web Interface (Easiest)

1. On your new repository page, click **"uploading an existing file"** link
2. Drag and drop ALL your files into the upload area:
   - `index.html`
   - `styles.css`
   - `script.js`
   - `manifest.json`
   - `service-worker.js`
   - `icon-192.png` (if you created it)
   - `icon-512.png` (if you created it)
   - `README.md` (optional)
3. Scroll down and click **"Commit changes"**

### Option B: Using Git Command Line (Advanced)

If you have Git installed on your computer:

```bash
# Navigate to your project folder
cd "C:\Cursor\watch app"

# Initialize git repository
git init

# Add all files
git add .

# Commit files
git commit -m "Initial commit: Basketball Tracker App"

# Add GitHub repository (replace YOUR_USERNAME with your GitHub username)
git remote add origin https://github.com/YOUR_USERNAME/basketball-tracker.git

# Push to GitHub
git branch -M main
git push -u origin main
```

## Step 4: Enable GitHub Pages

### Detailed Steps:

1. **Go to your repository page** (the page where you see your files)

2. **Click on "Settings"** 
   - It's in the **top menu bar** of your repository (next to Code, Issues, Pull requests, etc.)
   - If you don't see it, make sure you're logged in and you're the owner of the repository

3. **Find "Pages" in the left sidebar**
   - Scroll down the left sidebar menu
   - Look for **"Pages"** (it's usually near the bottom, under "Security" section)
   - Click on **"Pages"**

4. **Configure GitHub Pages**:
   - Under **"Source"** or **"Build and deployment"**:
     - **Branch**: Select **"main"** (or **"master"** if that's your branch name)
     - **Folder**: Select **"/ (root)"** or **"/"**
   - Click **"Save"** button

5. **Wait 2-5 minutes** for GitHub to build your site

6. **Get your URL**:
   - After saving, GitHub will show you a message like:
     ```
     Your site is live at https://YOUR_USERNAME.github.io/basketball-tracker/
     ```
   - Or go back to the Pages settings - the URL will be displayed there

### If you still can't find "Pages":

**Option A: Check repository visibility**
- Make sure your repository is **Public** (not Private)
- Go to Settings → scroll to bottom → "Danger Zone" → "Change visibility"
- Free GitHub Pages only works with Public repositories

**Option B: Alternative navigation**
- Try this URL directly (replace YOUR_USERNAME and REPO_NAME):
  ```
  https://github.com/YOUR_USERNAME/REPO_NAME/settings/pages
  ```

**Option C: Check if you're in the right place**
- Make sure you're on the repository page (not your profile)
- The URL should look like: `https://github.com/YOUR_USERNAME/basketball-tracker`
- Then click "Settings" from there

## Step 5: Update Service Worker for GitHub Pages

Since GitHub Pages uses a subdirectory, we need to update the service worker registration:

1. Go to your repository
2. Click on `script.js` file
3. Click the pencil icon (Edit)
4. Find this line:
   ```javascript
   navigator.serviceWorker.register('/service-worker.js')
   ```
5. Change it to:
   ```javascript
   navigator.serviceWorker.register('/basketball-tracker/service-worker.js')
   ```
   (Replace `basketball-tracker` with your repository name)
6. Click **"Commit changes"**

**OR** if your repository is at the root (username.github.io), keep it as `/service-worker.js`

## Step 6: Access on Mobile

1. Open the GitHub Pages URL on your mobile browser:
   ```
   https://YOUR_USERNAME.github.io/basketball-tracker/
   ```
2. **For Android**: 
   - Chrome menu → "Add to Home screen"
3. **For iOS**:
   - Safari Share button → "Add to Home Screen"

## Troubleshooting

### Files not showing?
- Make sure all files are in the root of the repository
- Check that files are committed (green checkmark)

### Service worker not working?
- Make sure the path in `script.js` matches your repository name
- Service workers only work over HTTPS (GitHub Pages provides this)

### Can't access the site?
- Wait 5-10 minutes after enabling Pages
- Check the Pages settings to see if there are any errors
- Make sure repository is set to **Public**

### Icons not showing?
- Make sure `icon-192.png` and `icon-512.png` are uploaded
- Use the `create-icons.html` file to generate them first

## Quick Checklist

- [ ] Created GitHub account
- [ ] Created new repository
- [ ] Uploaded all files (index.html, styles.css, script.js, manifest.json, service-worker.js)
- [ ] Generated and uploaded icon files
- [ ] Enabled GitHub Pages
- [ ] Updated service worker path (if needed)
- [ ] Tested the URL in browser
- [ ] Installed on mobile device

## Your App URL Format

```
https://YOUR_USERNAME.github.io/REPOSITORY_NAME/
```

Example:
```
https://johndoe.github.io/basketball-tracker/
```

That's it! Your app is now live and accessible on mobile! 🎉
