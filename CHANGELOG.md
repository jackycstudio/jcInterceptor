# Changelog

All notable changes to the JC Interceptor extension will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [1.0.0] - 2024-11-04

### Added
- Initial release of JC Interceptor
- Request interception using Chrome's declarativeNetRequest API
- Support for multiple match types (contains, exact, starts with, regex)
- URL redirection functionality
- Request blocking capability
- CORS bypass using webRequest API
- Priority system for rule ordering
- Beautiful popup UI for rule management
- Advanced options page with table view
- Import/Export functionality for rules backup
- Real-time rule updates without page reload
- Enable/disable individual rules
- Global toggle for all interception
- Test page for validating interception rules
- Comprehensive documentation and examples
- Icon generator tool

### Features
- **Match Types**
  - Contains: Match URLs containing pattern
  - Exact: Match exact URL string
  - Starts With: Match URLs beginning with pattern
  - Regex: Advanced pattern matching

- **Action Types**
  - Redirect: Redirect to different URL
  - Block: Block requests entirely

- **CORS Bypass**
  - Automatic permissive CORS headers
  - Configurable enable/disable
  - Works with all request types

- **Rule Management**
  - Create, edit, delete rules
  - Duplicate existing rules
  - Enable/disable rules individually
  - Priority-based rule ordering
  - Export rules as JSON
  - Import rules from JSON

- **User Interface**
  - Modern, gradient-based design
  - Responsive layout
  - Real-time status updates
  - Toast notifications
  - Empty state placeholders
  - Intuitive form validation

### Technical Details
- Built with Manifest V3
- Uses declarativeNetRequest for efficiency
- Vanilla JavaScript (no dependencies)
- Chrome Storage API for persistence
- Service Worker architecture

## [Unreleased]

### Changed
- Migrated CORS handling to Manifest V3 `declarativeNetRequest (modifyHeaders)`
- Added per-rule (conditional) CORS with customizable headers
- Removed `webRequest`/`webRequestBlocking` usage and permissions
- Options page now auto-refreshes when rules/toggles change (live updates)

### Planned Features
- [ ] Header modification support
- [ ] Request/response body modification
- [ ] Conditional rules based on request method
- [ ] Rule templates and presets
- [ ] Statistics and logging dashboard
- [ ] Dark mode UI toggle
- [ ] Cloud sync for rules
- [ ] Rule categories/groups
- [ ] Search and filter rules
- [ ] Keyboard shortcuts
- [ ] Rule testing without enabling
- [ ] Import from other interceptor extensions
- [ ] Export to different formats (CSV, YAML)

### Future Enhancements
- [ ] Resource type filtering (script, stylesheet, image, etc.)
- [ ] Time-based rule activation
- [ ] Domain-specific rule sets
- [ ] Rule suggestions based on current tab
- [ ] Performance metrics
- [ ] Request history viewer
- [ ] Advanced regex editor with testing
- [ ] Bulk operations on rules
- [ ] Rule validation and warnings

---

## Version History

### Version Numbering
- **MAJOR version**: Incompatible API changes
- **MINOR version**: New functionality (backwards compatible)
- **PATCH version**: Bug fixes (backwards compatible)

### Support
For issues and feature requests, please visit the GitHub repository.
