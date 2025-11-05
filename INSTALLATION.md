# Installation Guide

## Quick Start

Follow these steps to install the JC Interceptor extension:

### Step 1: Generate Icons

1. Open `create-icons.html` in your web browser
2. Click "📥 Download All Icons"
3. Save all four icon files to the `icons/` directory:
   - icon16.png
   - icon32.png
   - icon48.png
   - icon128.png

> **Note:** The extension will work without icons, but Chrome will use a default icon instead.

### Step 2: Load Extension in Chrome

1. Open Google Chrome
2. Navigate to `chrome://extensions/` or:
   - Click the three-dot menu (⋮) in the top-right
   - Select "Extensions" → "Manage Extensions"

3. **Enable Developer Mode**
   - Toggle the switch in the top-right corner

4. **Load Unpacked Extension**
   - Click "Load unpacked" button
   - Navigate to the `jc-interceptor` folder
   - Click "Select Folder"

5. **Verify Installation**
   - You should see "JC Interceptor" in your extensions list
   - The extension icon should appear in your toolbar

### Step 3. Pin Extension (Optional but Recommended)

1. Click the puzzle icon (🧩) in Chrome's toolbar
2. Find "JC Interceptor"
3. Click the pin icon to keep it visible

## First Time Setup

### 1. Open the Extension

Click the extension icon in your toolbar to open the popup.

### 2. Create Your First Rule

Example: Redirect API calls to localhost

1. Click "+ Add Rule"
2. Fill in the form:
   - **Rule Name:** "Redirect API to Local"
   - **Match Type:** "Contains"
   - **Match URL:** "api.production.com"
   - **Action Type:** "Redirect"
   - **Redirect To URL:** "http://localhost:3000"
   - **Priority:** "10"
3. Click "Save Rule"

### 3. Test the Rule

1. Visit a website that makes requests to `api.production.com`
2. Open Chrome DevTools (F12)
3. Go to the "Network" tab
4. Verify requests are being redirected to `localhost:3000`

## Enabling CORS Bypass

If you're developing a web application and encountering CORS errors:

1. Open the extension popup
2. Check the "CORS Bypass" checkbox
3. Reload your web page
4. CORS errors should now be resolved

## Troubleshooting

### Extension Not Loading

**Error:** "Manifest file is missing or unreadable"
- **Solution:** Ensure `manifest.json` is in the root directory and properly formatted

**Error:** "Could not load icon 'icons/icon16.png'"
- **Solution:** Generate icons using `create-icons.html` or the extension will use defaults

### Rules Not Working

1. **Check the toggle:** Ensure "Enabled" is ON in the popup
2. **Verify the pattern:** Make sure your match URL is correct
3. **Check priority:** Higher priority rules override lower ones
4. **Reload the page:** Some rules require a page reload to take effect

### CORS Issues Persist

1. Ensure CORS Bypass is checked in the popup
2. Hard reload the page (Ctrl+Shift+R or Cmd+Shift+R)
3. Check if the request is coming from a Chrome extension page (chrome-extension://) - CORS bypass doesn't work on extension pages

## Updating the Extension

When you make changes to the extension files:

1. Go to `chrome://extensions/`
2. Find "JC Interceptor"
3. Click the refresh icon (🔄)
4. Reload any open tabs to apply changes

## Uninstalling

1. Go to `chrome://extensions/`
2. Find "JC Interceptor"
3. Click "Remove"
4. Confirm the uninstallation

Your rules will be deleted upon uninstallation. Export them first if you want to keep them!

## Next Steps

- Read the [README.md](README.md) for detailed usage instructions
- Check out example use cases in the documentation
- Explore the Options page for advanced features

## Need Help?

- Check the [README.md](README.md) for comprehensive documentation
- Look at the "Usage Tips" section in the Options page
- Open an issue on GitHub if you encounter problems

---

**Happy Intercepting! 🚀**
