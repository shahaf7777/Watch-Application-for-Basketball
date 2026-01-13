# Quick Guide: Deploy Your App to the Web

## 🚀 Easiest Method: Netlify (Recommended - 2 minutes)

### Step 1: Prepare Your Files
Make sure you have these files in your project folder:
- ✅ `index.html`
- ✅ `styles.css`
- ✅ `script.js`
- ✅ `manifest.json`
- ✅ `service-worker.js`
- ✅ `icon-192.png` (optional but recommended)
- ✅ `icon-512.png` (optional but recommended)

### Step 2: Deploy to Netlify

1. **Go to Netlify**: https://www.netlify.com
2. **Sign up** (free) - you can use your email or GitHub account
3. **Drag and Drop**:
   - On the Netlify dashboard, find the "Sites" section
   - Simply **drag your entire project folder** onto the Netlify page
   - Wait 30 seconds for it to deploy
4. **Get Your URL**: 
   - Netlify will give you a URL like: `https://random-name-12345.netlify.app`
   - You can customize it in Settings → Domain settings

### Step 3: Access on Your Phone
1. Open the Netlify URL on your phone's browser
2. **For iPhone**: Tap Share → "Add to Home Screen"
3. **For Android**: Tap Menu → "Add to Home screen"

**Done!** Your app is now live and accessible on your phone! 🎉

---

## 📦 Alternative: GitHub Pages (Free, but takes 5-10 minutes)

### Step 1: Create GitHub Account
1. Go to https://github.com
2. Sign up for a free account

### Step 2: Create Repository
1. Click the **"+"** icon → **"New repository"**
2. Name it: `basketball-tracker` (or any name)
3. Make it **Public**
4. Click **"Create repository"**

### Step 3: Upload Files
1. On the repository page, click **"uploading an existing file"**
2. **Drag and drop ALL your files**:
   - `index.html`
   - `styles.css`
   - `script.js`
   - `manifest.json`
   - `service-worker.js`
   - `icon-192.png`
   - `icon-512.png`
3. Scroll down, click **"Commit changes"**

### Step 4: Enable GitHub Pages
1. Click **"Settings"** tab
2. Click **"Pages"** in left sidebar
3. Under "Source", select:
   - Branch: **main**
   - Folder: **/ (root)**
4. Click **"Save"**
5. Wait 2-5 minutes

### Step 5: Access Your App
Your app will be at:
```
https://YOUR_USERNAME.github.io/basketball-tracker/
```

Replace `YOUR_USERNAME` with your GitHub username and `basketball-tracker` with your repository name.

---

## 🌐 Other Free Options

### Vercel (Similar to Netlify)
1. Go to https://vercel.com
2. Sign up with GitHub
3. Import your repository
4. Deploy automatically

### Firebase Hosting
1. Go to https://firebase.google.com
2. Create a project
3. Install Firebase CLI
4. Deploy with: `firebase deploy`

---

## 📱 After Deployment

### Install on iPhone:
1. Open the URL in **Safari**
2. Tap the **Share button** (square with arrow)
3. Scroll down → Tap **"Add to Home Screen"**
4. Tap **"Add"**

### Install on Android:
1. Open the URL in **Chrome**
2. Tap the **Menu** (3 dots)
3. Tap **"Add to Home screen"** or **"Install app"**
4. Tap **"Install"**

---

## ✅ Quick Checklist

Before deploying, make sure:
- [ ] All files are in the same folder
- [ ] `index.html` is the main file
- [ ] Icons are created (use `create-icons.html` if needed)
- [ ] Test the app locally first (open `index.html` in browser)

---

## 🔧 Troubleshooting

**App not loading?**
- Make sure all files are uploaded
- Check that `index.html` is in the root folder
- Wait a few minutes after deployment

**Icons not showing?**
- Make sure `icon-192.png` and `icon-512.png` exist
- Use `create-icons.html` to generate them

**Service worker not working?**
- Must be served over HTTPS (all hosting services provide this)
- Make sure `service-worker.js` is uploaded

**Can't access on phone?**
- Make sure you're using the correct URL
- Try refreshing the page
- Clear browser cache if needed

---

## 🎯 Recommended: Netlify

**Why Netlify?**
- ✅ Fastest deployment (30 seconds)
- ✅ Easiest to use (drag and drop)
- ✅ Free custom domain option
- ✅ Automatic HTTPS
- ✅ No technical knowledge needed

**Your app will be live at:**
```
https://your-app-name.netlify.app
```

Just drag, drop, and you're done! 🚀
