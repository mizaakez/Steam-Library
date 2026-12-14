# Changelog

This changelog records notable application, documentation, and release-process changes. Release status and verification notes are stated explicitly.

## 1.0.0 — First stable release preparation

- Prepared the repository for its first stable release, version 1.0.0.
- Updated the publishing workflow to create a standard GitHub Release rather than an Early Access pre-release.
- Configured stable releases to be marked as the latest release.
- Added a professional release description covering installation, capabilities, compatibility, source, and project independence.
- Updated the README with a Steam logo header, project overview, feature summary, installation guidance, and documentation links.

**Publication status:** The v1.0.0 release has not yet been published. The versioned APK must be added as `releases/Steam-Library-v1.0.0.apk` before the stable-release workflow can create the release.

## 2026-12-14 — Repository presentation and application metadata

- Synchronized the application entry point with the supplied HTML asset.
- Updated the application title and descriptive metadata.
- Restored browser zoom support and added visible keyboard focus and reduced-motion preferences.
- Standardized repository documentation, issue templates, and release guidance.
- Expanded local signing-file exclusions in `.gitignore`.

**Verification:** The supplied APK's bundled `assets/index.html` was compared with the supplied standalone `index.html`; their contents matched. The updated source has not been independently installed and tested on a physical Android device.

## 2026-12-12 — v0.1.1 Early Access

- Published the maintainer-provided APK as `releases/Steam-Library-v0.1.1.apk`.
- Paired the package with the application source at the `v0.1.1` release tag.
- Introduced semantic-version release publishing for Early Access builds.
- Retained the release as a pre-release pending physical-device installation and feature checks.

**Verification:** The Android packaging workflow completed successfully for the source revision used by the release. CI packaging does not confirm that all features work on a physical Android device.

## Previous project maintenance — December 11, 2026

- Restored the self-contained application entry point from the December 11 baseline.
- Preserved the earlier split stylesheet and application script under `assets/` for reference.
- Retained the Android build workflow, issue templates, contribution guide, security policy, and project documentation.

## Earlier project history — December 10, 2026

- Added the initial Steam Library application source.
- Introduced an earlier split HTML, CSS, and JavaScript structure.
- Added repository contribution guidance, issue templates, and supporting documentation.

## Versioning

Public stable releases use semantic version tags in the format `vMAJOR.MINOR.PATCH`. The initial stable release is planned as `v1.0.0`. Each release should include the APK and matching application source from the same tagged commit. Successful CI packaging and physical-device testing are separate verification steps.
