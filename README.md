# Steam Library

<p align="center">
  <strong>A Steam-inspired game library and Android launcher.</strong><br>
  Organize your collection, personalize game artwork, and access supported Android games from one place.
</p>

<p align="center">
  <a href="https://github.com/mizaakez/Steam-Library/actions/workflows/android-apk.yml"><img src="https://github.com/mizaakez/Steam-Library/actions/workflows/android-apk.yml/badge.svg" alt="Android build"></a>
  <a href="https://github.com/mizaakez/Steam-Library/releases"><img src="https://img.shields.io/github/v/release/mizaakez/Steam-Library?include_prereleases&label=latest%20pre-release" alt="Latest pre-release"></a>
  <a href="LICENSE"><img src="https://img.shields.io/badge/license-MIT-blue.svg" alt="MIT License"></a>
  <img src="https://img.shields.io/badge/platform-Android-3DDC84?logo=android&logoColor=white" alt="Android">
  <img src="https://img.shields.io/badge/status-Early%20Access-orange" alt="Early Access">
</p>

> Steam Library is an independent project. It is not the official Steam client and is not affiliated with or endorsed by Valve Corporation.

## Overview

Steam Library brings a familiar, desktop-inspired library experience to Android. It is designed to help you keep a personal game collection organized, customize its appearance, explore supported Steam information, and launch compatible Android apps.

The project is in **Early Access**. Features and integrations may change as the application is tested and improved.

## Features

| Area | Capabilities |
| --- | --- |
| **Game library** | Add, edit, remove, search, sort, and filter personal game entries. |
| **Organization** | Create collections, manage favorites, and hide games from the main library view. |
| **Artwork** | Customize covers, icons, banners, and other game imagery. |
| **Steam information** | Look up App IDs and access supported profile, Store, DLC, wishlist, and Community information. |
| **Android launcher** | Configure supported Android app package names and hand off launch requests to installed apps. |
| **Personalization** | Use library display options, notes, and available interface settings. |
| **Data management** | Use the in-app backup and restore options to manage library data. |

Some features require an internet connection, a public Steam profile, valid API credentials, or a compatible installed Android app.

## Getting started

### Install the Android app

1. Open the [GitHub Releases](https://github.com/mizaakez/Steam-Library/releases) page.
2. Download the APK attached to the latest published Early Access release.
3. Install it on a compatible Android device.
4. Open Steam Library and add games to your collection.

The latest published package remains a pre-release. The APK attached to a release is paired with the source at that release's tag; the latest source on the main branch may contain changes that are not yet included in a published APK.

### Add and launch games

- Add a game using its name, Steam App ID, or supported Store link.
- Organize entries with collections and favorites.
- Customize artwork to suit your library.
- To launch an Android game, configure its package name and ensure the app is installed on the device.

Steam Library does not install games. Launching is limited to supported Android app handoff.

## Build from source

The repository includes a GitHub Actions workflow for creating a debug APK from the current application source.

1. Open the repository's [Actions](https://github.com/mizaakez/Steam-Library/actions) page.
2. Select **Build Android APK**.
3. Choose **Run workflow**.
4. After the run completes, download the **steam-library-debug-apk** artifact.

The workflow packages the root-level index.html file with Capacitor. It produces a debug build for testing, not a signed production release. Workflow artifacts are retained for a limited period; published release assets remain available through GitHub Releases.

## Project structure

| Path | Purpose |
| --- | --- |
| index.html | Current self-contained application entry point. |
| assets/css/style.css | Preserved stylesheet from an earlier split-file revision. |
| assets/js/app.js | Preserved application script from an earlier split-file revision. |
| docs/ | Architecture, changelog, roadmap, and release documentation. |
| releases/ | Versioned Android APK files used for public releases. |
| .github/workflows/ | Automated Android build and release workflows. |
| .github/ISSUE_TEMPLATE/ | Structured bug report and feature request forms. |

The files under assets are retained for historical reference. The current application entry point does not load them.

## Technology

- HTML, CSS, and JavaScript for the application interface.
- Capacitor 7 for Android packaging.
- Android WebView for the packaged application runtime.
- GitHub Actions for repeatable debug builds and release publishing.
- Local device storage for personal library data.
- Optional Steam and artwork service integrations.

## Project status and limitations

Steam Library is an **Early Access** project. Some functions may be incomplete, dependent on external services, or unverified on specific devices.

Steam Library:
- Does not replace the official Steam client.
- Does not install or run Windows PC games.
- Does not bypass purchases, platform restrictions, or account requirements.
- Does not provide access to games beyond the integrations and launch options explicitly supported by the application.
- Can only hand off Android launch requests to compatible apps installed on the device.

Steam is a trademark of Valve Corporation. All other trademarks and game artwork belong to their respective owners.

## Privacy and configuration

Optional integrations may use Steam profile information, Steam Web API credentials, SteamGridDB artwork credentials, and Store region preferences.

Keep API keys, passwords, access tokens, signing credentials, and personal account information out of commits, screenshots, issue reports, and shared logs. Review profile privacy settings before enabling connected features. See the [Security Policy](SECURITY.md) before reporting a security concern.

## Development and AI disclosure

AI tools may be used to assist with implementation, documentation, debugging, and interface iteration. Product decisions, project direction, and release decisions remain with the maintainer. AI-generated changes can contain errors or incomplete behavior, so features should be reviewed and tested before being treated as stable.

## Documentation

- [Architecture](docs/ARCHITECTURE.md)
- [Changelog](docs/CHANGELOG.md)
- [Development roadmap](docs/ROADMAP.md)
- [Release preparation](docs/RELEASING.md)
- [Contribution guidelines](CONTRIBUTING.md)
- [Security policy](SECURITY.md)

## Contributing

Bug reports, practical suggestions, and focused contributions are welcome. Please read [CONTRIBUTING.md](CONTRIBUTING.md) before opening an issue or pull request.

## License

Steam Library is distributed under the MIT License. See [LICENSE](LICENSE) for details.
