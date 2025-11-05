# Build Guide for JC Interceptor

## 🎯 TL;DR - No Build Required!

This extension is built with vanilla JavaScript and requires **NO build step**. Simply load it directly into Chrome.

## 📦 Quick Setup

### 1. Generate Icons (Recommended)

**Option A: Use the Icon Generator**
```
1. Open create-icons.html in your browser
2. Click "📥 Download All Icons"
3. Save all 4 icon files (icon16.png, icon32.png, icon48.png, icon128.png)
4. Place them in the icons/ folder
```

**Option B: Skip Icons**
- The extension works without custom icons
- Chrome will use a default extension icon

### 2. Load in Chrome

```
1. Open chrome://extensions/
2. Enable "Developer mode" (top-right toggle)
3. Click "Load unpacked"
4. Select this folder: request-interceptor-extension
5. Done! The extension is now loaded ✅
```

### 3. Verify Installation

- Look for "JC Interceptor" in your extensions list
- Click the extension icon in the toolbar
- You should see the popup interface

## 🔧 Why No Build Step?

This extension uses:

| Technology | Build Required? |
|------------|----------------|
| Vanilla JavaScript | ❌ No |
| Plain CSS | ❌ No |
| Static HTML | ❌ No |
| Manifest V3 | ❌ No (Native Chrome format) |

**Result:** Load and run directly in Chrome!

## 📤 Packaging for Distribution

### Create a ZIP for Chrome Web Store

**Windows (PowerShell):**
```powershell
# Method 1: Using Compress-Archive
Compress-Archive -Path * -DestinationPath jc-interceptor.zip -Force

# Method 2: Exclude unnecessary files
$files = Get-ChildItem -Exclude @('*.zip', '.git', '.gitignore', '*.md', 'create-icons.html', 'BUILD.md')
Compress-Archive -Path $files -DestinationPath jc-interceptor.zip -Force
```

**Linux/Mac:**
```bash
# Exclude documentation and helper files
zip -r jc-interceptor.zip . -x "*.zip" "*.git*" "*.md" "create-icons.html" "BUILD.md" "examples/*"
```

### What to Include in ZIP

**Required Files:**
- ✅ `manifest.json`
- ✅ `background.js`
- ✅ `popup.html`, `popup.css`, `popup.js`
- ✅ `options.html`, `options.css`, `options.js`
- ✅ `icons/` folder (with all 4 icon sizes)

**Optional (can exclude for production):**
- ❌ `.gitignore`
- ❌ `README.md`, `INSTALLATION.md`, `BUILD.md`, `CHANGELOG.md`
- ❌ `create-icons.html`
- ❌ `examples/` folder

## 🚀 Chrome Web Store Submission

If you want to publish to Chrome Web Store:

### Prerequisites
1. Chrome Developer account ($5 one-time fee)
2. All 4 icon sizes (16, 32, 48, 128)
3. Screenshots (1280x800 or 640x400)
4. Store listing images

### Steps
1. **Create ZIP Package**
   ```powershell
   Compress-Archive -Path manifest.json,background.js,popup.*,options.*,icons -DestinationPath jc-interceptor.zip
   ```

2. **Go to Chrome Web Store Developer Dashboard**
   - Visit: https://chrome.google.com/webstore/devconsole
   - Click "New Item"
   - Upload `jc-interceptor.zip`

3. **Fill Store Listing**
   - Name: JC Interceptor
   - Summary: Intercept, redirect, and modify HTTP requests with CORS bypass
   - Description: Copy from README.md
   - Category: Developer Tools
   - Language: English

4. **Upload Assets**
   - Icon: 128x128 (use icons/icon128.png)
   - Screenshots: Take screenshots of the popup and options page
   - Promotional images (optional)

5. **Privacy & Permissions**
   - Explain why you need each permission (from README.md)
   - Single purpose: Request interception for development

6. **Submit for Review**
   - Review time: 1-3 business days typically

## 🔍 Testing Before Distribution

### Manual Testing Checklist

- [ ] All icons display correctly
- [ ] Popup opens and closes properly
- [ ] Can create, edit, delete rules
- [ ] Rules persist after browser restart
- [ ] Redirects work as expected
- [ ] CORS bypass functions correctly
- [ ] Options page loads properly
- [ ] Import/Export works
- [ ] No console errors

### Test in Different Scenarios

1. **Fresh Install**
   ```
   - Remove extension
   - Reinstall
   - Verify default settings
   ```

2. **With Rules**
   ```
   - Create multiple rules
   - Enable/disable rules
   - Test priority ordering
   ```

3. **Import/Export**
   ```
   - Export rules
   - Clear all rules
   - Import rules back
   - Verify all rules restored
   ```

## 🛠️ Development Workflow

### Making Changes

1. **Edit Files**
   - Modify any .js, .html, or .css files
   - Save your changes

2. **Reload Extension**
   ```
   1. Go to chrome://extensions/
   2. Find "JC Interceptor"
   3. Click the refresh icon (🔄)
   4. Reload any open tabs
   ```

3. **Test Changes**
   - Open the extension popup
   - Verify your changes work
   - Check browser console for errors (F12)

### Debugging

**View Background Service Worker Logs:**
```
1. Go to chrome://extensions/
2. Find "JC Interceptor"
3. Click "service worker" link
4. DevTools opens with console logs
```

**Debug Popup:**
```
1. Right-click extension icon
2. Select "Inspect popup"
3. DevTools opens for popup
```

**Debug Options Page:**
```
1. Open options page
2. Press F12
3. DevTools opens
```

## 📋 Pre-Release Checklist

Before distributing or publishing:

- [ ] Update version in `manifest.json`
- [ ] Update `CHANGELOG.md` with new changes
- [ ] Test in Chrome (latest stable)
- [ ] Test in Chrome (latest beta) - optional
- [ ] Generate all icon sizes
- [ ] Run through test page (`examples/test-page.html`)
- [ ] Verify no console errors
- [ ] Check permissions are still needed
- [ ] Update README if features changed
- [ ] Create ZIP package
- [ ] Test ZIP by loading as unpacked

## 🔒 Code Signing (Optional)

For enterprise distribution, you can create a signed CRX:

```bash
# Generate private key (first time only)
openssl genrsa -out private-key.pem 2048

# Package and sign extension
chrome --pack-extension=./request-interceptor-extension --pack-extension-key=private-key.pem

# Output: jc-interceptor.crx
```

**Note:** Chrome Web Store handles signing automatically.

## 📚 Additional Resources

- [Chrome Extension Manifest V3 Guide](https://developer.chrome.com/docs/extensions/mv3/)
- [Chrome Web Store Developer Documentation](https://developer.chrome.com/docs/webstore/)
- [Extension Development Best Practices](https://developer.chrome.com/docs/extensions/mv3/devguide/)

## 🤝 Contributing

If others want to contribute:

1. Fork the repository
2. Make changes
3. Test locally using "Load unpacked"
4. Submit pull request
5. Maintain changes in manifest version

---

**Remember:** This is a pure client-side extension with no build requirements! 🎉
