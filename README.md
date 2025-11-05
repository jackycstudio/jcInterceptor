# 🛡️ JC Interceptor

A powerful Chrome extension for intercepting, redirecting, and modifying HTTP requests with CORS bypass capabilities. Perfect for developers who need to test APIs, bypass CORS restrictions, or redirect requests during development.

## ✨ Features

- **Request Interception**: Intercept any HTTP/HTTPS request based on URL patterns
- **Flexible Redirects**: Redirect requests to different URLs (great for local development)
- **CORS Bypass**: Global or per-rule (conditional) with customizable headers
- **Multiple Match Types**: Support for exact match, contains, starts with, and regex patterns
- **Conditional CORS Rules**: Apply CORS headers only when URL pattern (and optional resource type) matches
- **Request Blocking**: Block unwanted requests entirely
- **Priority System**: Control which rules take precedence
- **Import/Export**: Backup and share your rules as JSON
- **Beautiful UI**: Modern, intuitive interface with dark mode support
- **Real-time Updates**: Changes apply immediately without reloading

## 🚀 Installation

### Method 1: Load Unpacked Extension (Development)

1. **Download/Clone** this repository to your local machine
   ```bash
   git clone https://github.com/yourusername/jc-interceptor.git
   ```

2. **Open Chrome Extensions Page**
   - Navigate to `chrome://extensions/`
   - Or click Menu → More Tools → Extensions

3. **Enable Developer Mode**
   - Toggle the "Developer mode" switch in the top-right corner

4. **Load the Extension**
   - Click "Load unpacked"
   - Select the extension directory (`jc-interceptor`)

5. **Pin the Extension** (Optional)
   - Click the puzzle icon in the Chrome toolbar
   - Find "JC Interceptor" and click the pin icon

### Method 2: Install from Chrome Web Store (Coming Soon)

Once published, you'll be able to install directly from the Chrome Web Store.

## 📖 Usage Guide

### Basic Setup

1. **Click the Extension Icon** to open the popup
2. **Ensure Interception is Enabled** (toggle in the top-right)
3. **Enable CORS Bypass** if needed (checkbox below the toggle)
4. **Add Your First Rule** by clicking "+ Add Rule"

### Creating a Redirect Rule

1. Click **"+ Add Rule"** button
2. Fill in the rule details:
   - **Rule Name**: A descriptive name for your rule
   - **Match Type**: How to match URLs
     - `Contains`: Matches URLs containing the pattern
     - `Exact Match`: Matches exact URL
     - `Starts With`: Matches URLs beginning with pattern
     - `Regex`: Use regular expressions
   - **Match URL Pattern**: The URL or pattern to match
   - **Action Type**: Choose between Redirect or Block
   - **Redirect To URL**: The destination URL (for redirects)
   - **Priority**: Higher numbers = higher priority (1-100)
3. Click **"Save Rule"**

### Creating a CORS Rule

1. Click **"+ Add Rule"**
2. Fill in the details:
   - **Rule Name**
   - **Match Type** and **Match URL Pattern** (e.g., Contains → `xxx`)
   - **Action Type**: `CORS Bypass`
   - Configure CORS fields (defaults provided):
     - Allow-Origin, Allow-Methods, Allow-Headers, Allow-Credentials, Expose-Headers
   - **Priority** (optional)
3. Save. The headers will apply only to matching requests.

### Example Use Cases

#### Redirect API to Local Development Server

**Scenario**: Redirect production API calls to your local server

- **Match Type**: `Contains`
- **Match URL**: `api.production.com`
- **Action**: `Redirect`
- **Redirect URL**: `http://localhost:3000`
- **Priority**: `10`

#### Block Analytics Tracking

**Scenario**: Block Google Analytics requests

- **Match Type**: `Contains`
- **Match URL**: `google-analytics.com`
- **Action**: `Block`
- **Priority**: `1`

#### Redirect Specific Endpoint

**Scenario**: Redirect a specific API endpoint

- **Match Type**: `Exact Match`
- **Match URL**: `https://api.example.com/v1/users`
- **Action**: `Redirect`
- **Redirect URL**: `http://localhost:8080/mock/users`
- **Priority**: `50`

#### Pattern Matching with Regex

**Scenario**: Redirect all `.jpg` images to a placeholder

- **Match Type**: `Regex`
- **Match URL**: `.*\\.jpg$`
- **Action**: `Redirect`
- **Redirect URL**: `https://via.placeholder.com/300`
- **Priority**: `5`

### Managing Rules

#### Enable/Disable Rules

- **In Popup**: Click the play/pause icon (▶️/⏸️) next to each rule
- **In Options**: Use the checkbox in the "Enabled" column

#### Edit Rules

- Click the edit icon (✏️) to modify rule settings

#### Delete Rules

- Click the trash icon (🗑️) and confirm deletion

#### Duplicate Rules

- Click the copy icon (📋) to create a copy of a rule

### CORS Bypass (Global and Conditional)

The extension uses Manifest V3's `declarativeNetRequest` to add CORS headers.

- **Global mode**: If the CORS toggle is enabled and there are no per-rule `CORS Bypass` rules, these default headers are applied to all responses:

```
Access-Control-Allow-Origin: *
Access-Control-Allow-Methods: GET, POST, PUT, DELETE, PATCH, OPTIONS
Access-Control-Allow-Headers: *
Access-Control-Allow-Credentials: true
Access-Control-Expose-Headers: *
```

- **Per-rule mode**: Add rules with Action Type = `CORS Bypass` to apply headers only when the URL matches. You can customize each header per rule in the popup.

Note: Browsers will reject `Access-Control-Allow-Credentials: true` when combined with `Access-Control-Allow-Origin: *`. Use a specific origin when enabling credentials.

### Import/Export Rules

#### Export Rules

1. Open **Options Page** (click "Advanced Options" in popup)
2. Click **"📤 Export"** or **"Export as JSON"**
3. Save the JSON file to your computer

#### Import Rules

1. Open **Options Page**
2. Click **"📥 Import"** or **"Choose File"** under Import Rules
3. Select your JSON file
4. Confirm the import (this replaces existing rules)

## 🔧 Advanced Configuration

### Options Page

Access advanced features by clicking "Advanced Options" in the popup or right-clicking the extension icon and selecting "Options".

Features available in Options:
- View all rules in a table format
- Bulk enable/disable rules
- Import/export functionality
- Clear all rules at once
- View usage tips and documentation

### Match Types Explained

| Match Type | Description | Example |
|------------|-------------|---------|
| **Contains** | URL contains the pattern anywhere | Pattern: `api` matches `https://api.example.com/users` |
| **Exact** | URL exactly matches the pattern | Pattern: `https://example.com` only matches that exact URL |
| **Starts With** | URL begins with the pattern | Pattern: `https://api.` matches all URLs starting with it |
| **Regex** | Use regular expressions | Pattern: `^https://api\\..*\\.com` for advanced matching |

### Priority System

- Rules with **higher priority** are evaluated first
- Range: 1-100 (default: 1)
- Use higher priority for more specific rules
- Example: Priority 100 for exact matches, Priority 1 for general patterns

## 🛠️ Development

### Project Structure

```
jc-interceptor/
├── manifest.json           # Extension configuration
├── background.js          # Service worker for request handling
├── popup.html            # Popup interface HTML
├── popup.css             # Popup styling
├── popup.js              # Popup logic
├── options.html          # Options page HTML
├── options.css           # Options page styling
├── options.js            # Options page logic
├── icons/                # Extension icons
│   ├── icon16.png
│   ├── icon32.png
│   ├── icon48.png
│   └── icon128.png
└── README.md             # This file
```

### Technologies Used

- **Manifest V3**: Latest Chrome extension format
- **declarativeNetRequest API**: For efficient request interception and header modification (`modifyHeaders`)
- **Chrome Storage API**: For persistent rule storage
- **Vanilla JavaScript**: No frameworks required

### Building from Source

No build process required! This extension uses vanilla JavaScript and can be loaded directly.

## 🔐 Permissions Explained

This extension requests the following permissions:

- **storage**: Store your rules and settings
- **declarativeNetRequest**: Intercept requests and modify headers (CORS)
- **declarativeNetRequestWithHostAccess**: Access all URLs for interception
- **declarativeNetRequestFeedback**: Debug rule matching
- **tabs**: Interact with browser tabs
- **host_permissions (`<all_urls>`)**: Required to intercept requests on all websites

## ⚠️ Important Notes

### Security Considerations

- This extension has broad permissions to modify web requests
- Only install from trusted sources
- Review rules before importing from others
- Be cautious when bypassing CORS in production environments

### Limitations

- Maximum 5000 dynamic rules (Chrome limit)
- Regex patterns must be RE2 compatible
- Some Chrome internal pages cannot be intercepted
- CORS bypass may not work for all edge cases

### Performance

- The extension uses Chrome's efficient declarativeNetRequest API
- Minimal performance impact on browsing
- Rules are evaluated natively by Chrome

## 🐛 Troubleshooting

### Rules Not Working

1. **Check if interception is enabled** (toggle in popup)
2. **Verify the match pattern** is correct
3. **Check rule priority** (higher priority rules override lower ones)
4. **Look for conflicting rules** that might interfere
5. **Open DevTools** and check the Network tab for request details

### CORS Still Blocked

1. **Ensure CORS Bypass is enabled** in the popup
2. **Reload the page** after enabling CORS bypass
3. **Check browser console** for specific error messages
4. Some requests may use preflight OPTIONS requests

### Extension Not Loading

1. **Check Chrome version** (requires Chrome 88+)
2. **Verify manifest.json** is valid JSON
3. **Look for errors** in `chrome://extensions/`
4. **Try reloading** the extension

## 📝 License

This project is licensed under the **MIT License** - see the [LICENSE](LICENSE) file for details.

### What This Means:
- ✅ Free to use, modify, and distribute
- ✅ Can be used commercially
- ✅ Minimal restrictions
- ⚠️ Provided "as-is" with no warranties

### Code Originality
- 100% original code written from scratch
- Uses only Chrome's public APIs (free to use)
- No proprietary dependencies
- See [LEGAL.md](LEGAL.md) for full IP details

## 🤝 Contributing

Contributions are welcome! Please feel free to submit issues or pull requests.

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📧 Support

For issues, questions, or suggestions:
- Open an issue on GitHub
- Contact the developer

## 🎯 Roadmap

- [ ] Header modification support
- [ ] Request/response body modification
- [ ] Conditional rules based on request method
- [ ] Rule templates/presets
- [ ] Statistics and logging
- [ ] Dark mode UI
- [ ] Sync rules across devices

---

**Made with ❤️ for developers by developers**
