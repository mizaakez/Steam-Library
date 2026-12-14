<div align="center">
  <img src="https://upload.wikimedia.org/wikipedia/commons/8/83/Steam_icon_logo.svg" alt="Steam logo" width="76">
  <h1>Steam Library</h1>
  <p><strong>Your game collection, organized in one place.</strong></p>
  <p>An independent, Steam-inspired game library and Android launcher.</p>
  <p>
    <a href="https://github.com/mizaakez/Steam-Library/actions/workflows/android-apk.yml"><img src="https://github.com/mizaakez/Steam-Library/actions/workflows/android-apk.yml/badge.svg" alt="Android build"></a>
    <a href="https://github.com/mizaakez/Steam-Library/releases"><img src="https://img.shields.io/github/v/release/mizaakez/Steam-Library?label=latest%20stable" alt="Latest stable release"></a>
    <a href="LICENSE"><img src="https://img.shields.io/badge/license-MIT-green.svg" alt="MIT License"></a>
    <img src="https://img.shields.io/badge/platform-Android-3DDC84?logo=android&logoColor=white" alt="Android">
  </p>
</div>

> Steam Library is an independent project. It is not the official Steam client and is not affiliated with, endorsed by, or sponsored by Valve Corporation.

## Overview

Steam Library brings a familiar desktop-inspired library experience to Android. It helps you organize a personal game collection, customize artwork, explore supported Steam information, and launch compatible Android apps.

The project is preparing its **first stable release, version 1.0.0**. The release will be published on GitHub once the versioned APK has been added and the release workflow has completed.

## Features

| Category | Features |
| --- | --- |
| **Game library** | Add, edit, remove, search, sort, and filter entries in a personal collection. |
| **Organization** | Group games into collections, manage favorites, and hide selected entries. |
| **Artwork** | Customize game covers, icons, banners, and other artwork. |
| **Steam information** | Look up App IDs and open supported profile, Store, DLC, wishlist, and Community pages. |
| **Android launcher** | Configure package names and hand off launch requests to compatible installed apps. |
| **Personalization** | Use available display options and customize the library experience. |
| **Data management** | Use in-app backup and restore options to manage local library data. |

Some integrations depend on network availability, profile visibility, valid credentials, or external service behavior.

## Installation

The first stable APK will be available from [GitHub Releases](https://github.com/mizaakez/Steam-Library/releases) after the v1.0.0 release is published.

1. Open the Releases page.
2. Download the APK attached to the stable release.
3. Install it on a compatible Android device.
4. Open Steam Library and add games to your collection.

## Build from source

The repository includes a GitHub Actions workflow that packages the current application source into a debug APK.

1. Open the repository's [Actions](https://github.com/mizaakez/Steam-Library/actions) page.
2. Select **Build Android APK**.
3. Choose **Run workflow**.
4. After the workflow completes, download the **steam-library-debug-apk** artifact.

The workflow uses the root-level `index.html` file and Capacitor 7. Its output is a debug build for testing; it is not a production release package.

## Project structure

| Path | Description |
| --- | --- |
| `index.html` | Current self-contained application entry point. |
| `assets/css/style.css` | Preserved stylesheet from an earlier split-file revision. |
| `assets/js/app.js` | Preserved application script from an earlier split-file revision. |
| `docs/` | Architecture, changelog, roadmap, and release documentation. |
| `releases/` | Versioned Android APK files used for GitHub Releases. |
| `.github/workflows/` | Automated Android build and stable-release workflows. |
| `.github/ISSUE_TEMPLATE/` | Structured bug report and feature request forms. |

The files under `assets/` are retained for historical reference. The current application entry point does not load them.

## Technology

- HTML, CSS, and JavaScript
- Capacitor 7 for Android packaging
- Android WebView
- GitHub Actions for automated builds and release publishing
- Local device storage for personal library data
- Optional Steam and artwork service integrations

## Scope and limitations

Steam Library is an independent library interface and Android launcher. It is not a replacement for the official Steam client.

- It does not install or run Windows PC games.
- It does not bypass purchases, platform restrictions, or account requirements.
- It does not grant access to games beyond the integrations explicitly configured by the user.
- Android launch handoff is limited to compatible apps installed on the device.
- Steam-related information may require network access, public profile information, or optional service credentials.

## Privacy and security

Optional integrations may use Steam profile information, Steam Web API credentials, SteamGridDB artwork credentials, and Store region preferences.

Never commit API keys, passwords, access tokens, signing credentials, or private account information. Keep signing files outside the repository and review the [Security Policy](SECURITY.md) before reporting a vulnerability.

## Development

AI tools may be used to assist with implementation, documentation, debugging, and interface iteration. The maintainer remains responsible for project direction, product decisions, and release decisions. Generated code can contain mistakes and should be tested before it is treated as stable.

## Documentation

- [Architecture](docs/ARCHITECTURE.md)
- [Changelog](docs/CHANGELOG.md)
- [Development roadmap](docs/ROADMAP.md)
- [Release guide](docs/RELEASING.md)
- [Contribution guidelines](CONTRIBUTING.md)
- [Security policy](SECURITY.md)

## Contributing

Bug reports, focused suggestions, and practical contributions are welcome. Review [CONTRIBUTING.md](CONTRIBUTING.md) before submitting an issue or pull request.

## License

Steam Library is distributed under the MIT License. See [LICENSE](LICENSE) for details.

---

<div align="center">
  <sub>Steam logo source: <a href="https://commons.wikimedia.org/wiki/File:Steam_icon_logo.svg">Wikimedia Commons</a>. Steam and its trademarks are the property of Valve Corporation. The logo is shown for identification only and does not imply endorsement or affiliation.</sub>
</div>
