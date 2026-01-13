# Mobile Setup Guide

This application is now a Progressive Web App (PWA) that can be installed on your mobile device!

## How to Use on Mobile

### Option 1: Access via Web Browser (Easiest)

1. **Host the files on a web server** (see hosting options below)
2. Open the URL in your mobile browser
3. The app will work like a native app

### Option 2: Install as App (Recommended)

#### For Android:
1. Open the app in Chrome browser
2. Tap the menu (three dots) in the top right
3. Select "Add to Home screen" or "Install app"
4. The app will appear on your home screen like a native app

#### For iOS (iPhone/iPad):
1. Open the app in Safari browser
2. Tap the Share button (square with arrow)
3. Scroll down and tap "Add to Home Screen"
4. The app will appear on your home screen

## Hosting Options

### Option 1: GitHub Pages (Free)
1. Create a GitHub account
2. Create a new repository
3. Upload all files to the repository
4. Enable GitHub Pages in repository settings
5. Access via: `https://yourusername.github.io/repository-name`

### Option 2: Netlify (Free)
1. Go to https://www.netlify.com
2. Sign up for free account
3. Drag and drop your project folder
4. Get instant URL like: `https://your-app-name.netlify.app`

### Option 3: Vercel (Free)
1. Go to https://vercel.com
2. Sign up for free account
3. Import your project
4. Get instant URL

### Option 4: Local Network (For Testing)
1. Use a simple HTTP server on your computer
2. Access from mobile using your computer's IP address
3. Example: `http://192.168.1.100:8000`

## Creating App Icons

The app needs icon files. You can:

1. **Use online icon generators:**
   - https://www.pwabuilder.com/imageGenerator
   - https://realfavicongenerator.net

2. **Create simple icons:**
   - Create 192x192 and 512x512 PNG images
   - Use a basketball emoji or your team logo
   - Save as `icon-192.png` and `icon-512.png`
   - Place in the same folder as index.html

3. **Quick solution:** Use any 192x192 and 512x512 PNG images temporarily

## Features on Mobile

✅ Works offline (after first load)
✅ Can be installed on home screen
✅ Full-screen app experience
✅ All features work: timers, stats, reports
✅ Data saved locally on device
✅ Responsive design for mobile screens

## Troubleshooting

- **Icons not showing?** Make sure icon files exist in the same folder
- **Service worker not working?** Must be served over HTTPS (or localhost)
- **Can't install?** Make sure you're using Chrome (Android) or Safari (iOS)

## Notes

- Data is stored locally on your device using localStorage
- Works best when served over HTTPS
- For offline use, load the app once while online first
