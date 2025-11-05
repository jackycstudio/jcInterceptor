# Legal & Intellectual Property Notice

## Code Originality

This extension (**JC Interceptor**) was created from scratch with 100% original code. No proprietary code, libraries, or templates from other extensions were used.

## What This Extension Uses

### Chrome Public APIs (Free to Use)
This extension uses only Chrome's public APIs, which are free for anyone to use:

- **declarativeNetRequest API** - Chrome's official API for request interception and header modification (CORS)
  - Documentation: https://developer.chrome.com/docs/extensions/reference/declarativeNetRequest/
  - License: Apache 2.0 (by Chromium Project)
  
- **storage API** - Chrome's storage API
  - Documentation: https://developer.chrome.com/docs/extensions/reference/storage/
  - License: Apache 2.0 (by Chromium Project)

### No Third-Party Libraries
- ✅ No external JavaScript libraries (jQuery, React, etc.)
- ✅ No CSS frameworks (Bootstrap, Tailwind CDN, etc.)
- ✅ No icon libraries or assets from third parties
- ✅ Pure vanilla JavaScript, HTML, and CSS

### Original Implementation
While similar extensions exist in the Chrome Web Store, this implementation:
- Uses different code architecture
- Has unique UI/UX design
- Implements features in original ways
- Contains no copied code from other extensions

## Similar Extensions (Prior Art)

The concept of HTTP request interception is well-established with many existing extensions:
- Requestly (proprietary)
- ModHeader (MIT License)
- Header Editor (GPL License)
- CORS Unblock (various implementations)
- Resource Override
- Redirector

**Note:** Having similar functionality is not a legal issue. The **implementation** (actual code) is what matters, and ours is completely original.

## Licensing

This extension is released under the **MIT License** (see LICENSE file).

### What This Means:
- ✅ Free to use, modify, and distribute
- ✅ Can be used commercially
- ✅ Can be forked and customized
- ✅ Minimal restrictions
- ⚠️ Provided "as-is" with no warranties

## Trademark Considerations

### Extension Name: "JC Interceptor"
- Custom name chosen by you
- No known trademark conflicts
- Generic descriptive terms ("interceptor")

### Recommendations:
1. **Search Chrome Web Store** before publishing to avoid name conflicts
2. **Check USPTO** (if selling in US) for trademark conflicts
3. **Consider alternative names** if conflicts arise:
   - "JC Request Manager"
   - "JC HTTP Interceptor"
   - "JC Dev Tools"

## Chrome Web Store Policy Compliance

### ✅ Compliant With:
- Single purpose: Request interception for development
- Clear permission descriptions
- No obfuscated code
- No malicious functionality
- Respects user privacy

### Extension Permissions Justification:
- `declarativeNetRequest`: Required to intercept requests and modify headers (CORS)
- `storage`: Required to save user rules
- `tabs`: Required to interact with browser tabs
- `<all_urls>`: Required to intercept requests on all sites

## Privacy & Data Collection

### ✅ Privacy-Friendly:
- **No data collection** - extension doesn't send data anywhere
- **No analytics** - no tracking or telemetry
- **No external requests** - runs entirely locally
- **User data stays local** - stored only in browser's local storage
- **Open source** - code is transparent and auditable

## Patent Considerations

### Non-Infringing:
- Request interception is a well-established technique
- Uses standard browser APIs
- No novel algorithms or methods
- Builds on prior art (many similar extensions exist)

## Chrome's Terms of Service

This extension complies with:
- [Chrome Web Store Developer Program Policies](https://developer.chrome.com/docs/webstore/program-policies/)
- [Chrome Extension Best Practices](https://developer.chrome.com/docs/extensions/mv3/devguide/)
- [Google API Terms of Service](https://developers.google.com/terms)

## User Responsibilities

### If You Modify or Redistribute:
1. **Keep the MIT License** - Include the LICENSE file
2. **Attribution** - Credit original author (optional but appreciated)
3. **Disclaimer** - Maintain "as-is" warranty disclaimer
4. **Compliance** - Ensure your modifications comply with laws

### If You Publish to Chrome Web Store:
1. **Review policies** - Read Chrome Web Store policies
2. **Accurate description** - Don't mislead users
3. **Privacy policy** - Add one if you collect any data
4. **Support** - Provide contact information

## Disclaimer

This extension is provided **"AS IS"** without warranty of any kind. The author is not responsible for:
- How you use the extension
- Legal compliance in your jurisdiction
- Misuse or unintended consequences
- Third-party claims

## Legal Advice

**This is not legal advice.** If you have specific legal concerns:
1. Consult with an intellectual property attorney
2. Review Chrome Web Store policies thoroughly
3. Consider trademark searches before publishing
4. Ensure compliance with your local laws

## Contact

For legal concerns or intellectual property questions:
- Review the code (it's open source)
- Check Chrome's official documentation
- Consult legal counsel if needed

## Summary

✅ **Safe to Use & Publish:**
- Original code implementation
- Uses only public Chrome APIs
- No proprietary dependencies
- MIT License (permissive)
- Complies with Chrome policies
- No known IP conflicts

⚠️ **Before Publishing:**
- Generate your own icons
- Choose a unique name
- Add privacy policy (if needed)
- Review Chrome Web Store policies
- Test thoroughly

---

**Last Updated:** November 5, 2025  
**Version:** 1.0.0
