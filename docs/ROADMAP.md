# Development Roadmap

This roadmap describes planned work for Steam Library. Priorities may change as the application is tested and the project evolves.

## Completed maintenance

- [x] Restore and maintain a self-contained application entry point.
- [x] Preserve the earlier split CSS and JavaScript files for reference.
- [x] Add an automated Capacitor-based Android debug build.
- [x] Add semantic-version publishing for public Early Access APKs.
- [x] Synchronize the main application source with the latest supplied WebView asset.
- [x] Improve application metadata, browser zoom support, keyboard focus visibility, and reduced-motion behavior.
- [x] Standardize repository documentation and issue templates.
- [x] Exclude common Android signing files and local credentials from version control.

## Stability and compatibility

- [ ] Confirm the current main-branch source builds successfully in GitHub Actions.
- [ ] Install and test the resulting APK on a physical Android device.
- [ ] Verify add, edit, remove, search, sort, favorites, and collection workflows.
- [ ] Test Android app handoff for configured package names.
- [ ] Test artwork selection and persistence.
- [ ] Test backup and restore with small and large libraries.
- [ ] Test startup, navigation, scrolling, touch input, and app resume behavior across common screen sizes.

## Steam-connected features

- [ ] Verify profile lookup behavior for public and private profiles.
- [ ] Document optional API credentials and external service limitations in the application.
- [ ] Test Store, DLC, Community Hub, and wishlist information.
- [ ] Improve offline handling and external API error messages.

## Quality and release readiness

- [ ] Add automated HTML and JavaScript validation.
- [ ] Add repeatable browser-level checks for critical library flows.
- [ ] Confirm every versioned APK corresponds to the exact source commit used for its release.
- [ ] Record known issues and physical-device test results in the changelog.
- [ ] Prepare signed distribution only when signing credentials can be managed securely.

## Release criteria

A feature should not be described as complete until it has been implemented, tested in its target environment, and documented. A successful CI build confirms compilation and packaging only; it does not establish that all application features work correctly.
