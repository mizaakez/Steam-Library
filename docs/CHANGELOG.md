# Changelog

This file records source, packaging, documentation, and release changes. A published pre-release is a test distribution, not a claim that all features have been verified.

## 2026-12-12 — v0.1.1 Early Access

- Included the latest maintainer-uploaded Android APK as `releases/Steam-Library-v0.1.1.apk`.
- Paired the package with the updated root-level `index.html` from the same source revision.
- Updated the release workflow to publish semantic version tags and public Early Access pre-releases.
- Kept the release marked as a pre-release pending physical-device installation and feature checks.
- Retained the earlier `v0.1.0` and date-based test build as historical releases.

**Verification note:** The Android packaging workflow passed for the matching source revision. The attached maintainer-uploaded APK has not been independently installed or tested on a physical Android device in this workflow.

## Previous project maintenance — December 11, 2026

- Restored the original self-contained application entry point from the December 11 baseline.
- Restored the earlier split stylesheet and application script under `assets/` for reference.
- Retained the Android APK build workflow, issue templates, contribution guide, security policy, and project documentation.
- Documented the active source file and the purpose of the preserved split files.
- Recorded the earlier desktop-style interface experiments in Git history without merging the reported-broken combined revision into the restored baseline.

## Earlier project history — December 10, 2026

- Added the initial Steam Library application source.
- Introduced a split HTML, CSS, and JavaScript structure.
- Added repository contribution guidance, issue templates, and a changelog.

## Versioning

The project uses semantic version tags for Early Access releases. The initial `v0.1.0` release remains available as the previous build; `v0.1.1` contains the newer maintainer-uploaded package. Device verification must be recorded separately from successful release publication.
