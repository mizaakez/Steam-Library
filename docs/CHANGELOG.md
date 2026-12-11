# Changelog

This file records notable application, interface, repository, and documentation changes. Entries describe development history; they do not imply that every historical experiment is part of the current build.

## Unreleased

### Restored project structure
- Restored the original self-contained application entry point from the December 11 baseline.
- Restored the earlier split stylesheet and application script under `assets/` so the source files remain available for reference.
- Retained the Android APK workflow, issue templates, contribution guide, security policy, and project documentation.
- Updated the project overview and repository guide to explain which files are active and which are retained for history.

### Build and documentation
- Documented the private Android debug-build process and artifact expiration.
- Clarified the project's scope as an independent Steam-inspired Android game library and launcher.
- Added architecture notes, release guidance, and a development roadmap.

## Development history — December 11, 2026

The following interface and application work was recorded in the repository history before the source was restored to the earlier baseline:

- Refined library navigation, sidebar controls, and active states.
- Updated the desktop-style top menu, header, and bottom controls.
- Reworked the Windows-inspired loading and startup presentation.
- Added animated featured artwork and hover-trailer behavior.
- Improved Store connection fallback behavior.
- Refined the desktop Store layout and content shelves.
- Adjusted the library shell layout and the placement of the **Add a Game** control.

These commits remain available in Git history for review and selective recovery. They are not silently merged into the restored baseline because the later combined build was reported to be broken.

## Earlier project history — December 10, 2026

- Added the initial Steam Library application source.
- Introduced a split HTML, CSS, and JavaScript structure.
- Added repository contribution guidance, issue templates, and a changelog.

## Versioning

No production release is declared by this changelog. A release should only be listed after its APK has been built from the matching source, installed, and tested.
