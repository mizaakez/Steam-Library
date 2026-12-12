# Changelog

This file records source, packaging, documentation, and release changes. A published pre-release is a test distribution, not a claim that all features have been verified.

## 2026-12-12 — uploaded Android test build

- Replaced the active root `index.html` with the updated source uploaded by the maintainer.
- Preserved the uploaded Android package and organized it under `releases/Steam-Library-2026.12.12.apk`.
- Added automated GitHub pre-release publishing for versioned APK files in `releases/`.
- Added the date-based build identifier `build-2026.12.12` because the uploaded HTML source does not declare a clear semantic app version.
- Updated the README, architecture notes, release instructions, and roadmap to match the new distribution flow.
- Kept the release marked as a pre-release until installation and device testing are completed.

**Verification note:** The uploaded APK is attached as supplied. It has not been independently installed or tested on a physical Android device in this workflow.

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

The December 12 build uses a date-based identifier because no explicit semantic version was found in the uploaded HTML source. Future releases should use the version declared by the app once that metadata is present. Device verification must be recorded separately from successful release publication.
