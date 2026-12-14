# Changelog

This changelog records meaningful application, documentation, and release-process changes. Early Access releases may contain incomplete or unverified behavior.

## Unreleased — December 14, 2026

- Synchronized the root application entry point with the current HTML asset bundled in the supplied Android package.
- Updated the application title and added descriptive application metadata.
- Restored browser zoom support and added focus visibility and reduced-motion preferences.
- Reworked repository documentation for consistent structure, terminology, and release guidance.
- Expanded local signing-file exclusions to help prevent private credentials from being committed.

**Verification:** The supplied APK's bundled index.html was compared with the supplied standalone index.html. This source update has not been independently installed or tested on a physical Android device. The current main-branch source should be rebuilt and tested before publishing a new versioned APK.

## 2026-12-12 — v0.1.1 Early Access

- Published the maintainer-provided Android package as releases/Steam-Library-v0.1.1.apk.
- Paired the package with the application source at the v0.1.1 release tag.
- Updated the release workflow to publish semantic-version tags and public Early Access pre-releases.
- Retained the release as a pre-release pending physical-device installation and feature checks.
- Kept earlier v0.1.0 and date-based test builds available as historical releases.

**Verification:** The Android packaging workflow passed for the source revision used by the v0.1.1 release. That result confirms packaging, not complete feature behavior on a physical device.

## Previous project maintenance — December 11, 2026

- Restored the self-contained application entry point from the December 11 baseline.
- Preserved the earlier split stylesheet and application script under assets for reference.
- Retained the Android APK build workflow, issue templates, contribution guide, security policy, and project documentation.
- Documented the active source file and the role of the preserved split files.

## Earlier project history — December 10, 2026

- Added the initial Steam Library application source.
- Introduced an earlier split HTML, CSS, and JavaScript structure.
- Added repository contribution guidance, issue templates, a changelog, and supporting documentation.

## Versioning

Public Early Access releases use semantic version tags in the format vMAJOR.MINOR.PATCH. Each release should include the application source from the same tagged commit as its APK. Device verification must be recorded separately from successful CI packaging.
