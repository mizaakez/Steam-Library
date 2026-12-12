# Development Roadmap

This roadmap tracks planned work for Steam Library. Priorities may change as the project is tested.

## Current priority — stability

- [x] Restore the December 11 baseline application source.
- [x] Preserve the earlier split CSS and JavaScript source files.
- [x] Retain the private Android APK build workflow and repository documentation.
- [ ] Confirm the 2026.12.12 APK installs and opens on a physical Android device.
- [ ] Test the primary library and launcher flows on Android.
- [ ] Record known issues and reproduce each reported bug before changing the interface.

## Launcher and library

- [ ] Verify add, edit, remove, search, sort, favorites, and collection workflows.
- [ ] Verify Android app handoff for configured package names.
- [ ] Improve handling for apps that are not installed or cannot be opened.
- [ ] Test custom artwork selection, display, and persistence.
- [ ] Test library backup and restore with small and large collections.

## Steam-connected features

- [ ] Verify profile lookup behavior with public and private profiles.
- [ ] Document required API credentials and service limitations.
- [ ] Test Store, DLC, Community Hub, and wishlist links.
- [ ] Improve offline and API-error messaging.

## Quality and release readiness

- [ ] Add automated HTML and JavaScript validation.
- [ ] Test common Android screen sizes and orientations.
- [ ] Verify loading, scrolling, touch input, and app resume behavior.
- [ ] Confirm the APK corresponds to the exact source commit.
- [x] Add automated publishing for date-named APK pre-releases.
- [x] Document a date-based build identifier when app version metadata is absent.
- [ ] Add explicit in-app version metadata and a reproducible release checklist.
- [ ] Prepare a signed release only when secure signing is configured.

## Release gate

A feature is not considered complete until it has been implemented, tested on a target device, and documented. A successful CI build confirms compilation and packaging only; it does not prove that every app feature works correctly.
