# Quick Guide: Use App on Your Phone

## Easiest Method: GitHub Pages (Free & Fast)

### Step 1: Create GitHub Account
1. Go to https://github.com
2. Sign up (it's free)

### Step 2: Create Repository
1. Click the **"+"** icon (top right) → **"New repository"**
2. Name it: `basketball-tracker` (or any name)
3. Make it **Public** (required for free hosting)
4. Click **"Create repository"**

### Step 3: Upload Files
1. On the repository page, click **"uploading an existing file"**
2. Drag and drop ALL these files:
   - `index.html`
   - `styles.css`
   - `script.js`
   - `manifest.json`
   - `service-worker.js`
   - `icon-192.png` (generate using `create-icons.html` first)
   - `icon-512.png` (generate using `create-icons.html` first)
3. Click **"Commit changes"**

### Step 4: Enable GitHub Pages
1. Go to **Settings** tab (top menu)
2. Click **"Pages"** (left sidebar)
3. Under **"Source"**:
   - Branch: **main**
   - Folder: **/ (root)**
4. Click **"Save"**
5. Wait 2-3 minutes

### Step 5: Get Your URL
Your app will be at:
```
https://YOUR_USERNAME.github.io/basketball-tracker/
```
(Replace YOUR_USERNAME with your GitHub username)

### Step 6: Use on Phone

#### Android:
1. Open the URL in **Chrome** browser
2. Tap menu (3 dots) → **"Add to Home screen"** or **"Install app"**
3. App appears on home screen!

#### iPhone/iPad:
1. Open the URL in **Safari** browser
2. Tap Share button (square with arrow)
3. Scroll down → **"Add to Home Screen"**
4. App appears on home screen!

## Generate Icons First!

Before uploading, create the icon files:
1. Open `create-icons.html` in your browser
2. Click **"Generate Icons"**
3. Save `icon-192.png` and `icon-512.png` to your project folder
4. Upload them with the other files

## Alternative: Netlify (Even Easier!)

1. Go to https://www.netlify.com
2. Sign up (free)
3. Drag and drop your entire project folder
4. Get instant URL!
5. Install on phone the same way

## That's It! 🎉

Your app will:
- ✅ Work on your phone
- ✅ Work offline (after first load)
- ✅ Look like a real app
- ✅ Save all data on your phone

## Need Help?

- **Icons not showing?** Make sure you generated and uploaded them
- **Can't access?** Wait a few minutes after enabling Pages
- **Service worker error?** Make sure all files are uploaded
