# Development Roadmap

This roadmap tracks planned work for Steam Library. Priorities may change as device testing and development continue.

## Repository and release preparation

- [x] Maintain a self-contained application entry point.
- [x] Preserve the earlier split CSS and JavaScript files for reference.
- [x] Add an automated Capacitor-based Android debug build.
- [x] Standardize repository documentation and issue templates.
- [x] Add local signing-file and credential exclusions.
- [x] Prepare a standard stable-release workflow.
- [x] Update the README with project branding and a Steam logo.
- [ ] Add the versioned v1.0.0 APK and publish the first stable release.
- [ ] Confirm the published APK installs and opens on a physical Android device.

## Stability and compatibility

- [ ] Verify add, edit, remove, search, sort, favorites, and collection workflows.
- [ ] Test Android app handoff for configured package names.
- [ ] Test artwork selection and persistence.
- [ ] Test backup and restore with small and large libraries.
- [ ] Test startup, navigation, scrolling, touch input, and app resume behavior across common screen sizes.

## Steam-connected features

- [ ] Verify profile lookup behavior with public and private profiles.
- [ ] Document optional API credentials and external service limitations in the application.
- [ ] Test Store, DLC, Community Hub, and wishlist information.
- [ ] Improve offline handling and external API error messages.

## Quality and release readiness

- [ ] Add automated HTML and JavaScript validation.
- [ ] Add repeatable browser-level checks for critical library flows.
- [ ] Confirm every versioned APK corresponds to the exact source commit used for its release.
- [ ] Record known issues and physical-device test results in the changelog.
- [ ] Keep signing credentials outside source control and configure any production signing process securely.

## Release criteria

A feature should not be described as complete until it has been implemented, tested in its target environment, and documented. Successful CI packaging confirms compilation and packaging only; it does not establish that all application features work correctly.
