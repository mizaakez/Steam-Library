<div align="center">
  <img src="https://upload.wikimedia.org/wikipedia/commons/8/83/Steam_icon_logo.svg" alt="Steam logo" width="76">
  <h1>Steam Library</h1>
  <p><strong>Your game collection, organized in one place.</strong></p>
  <p>An Android library experience based on the original APK shared by @techguy019 on TikTok.</p>
  <p>
    <a href="https://github.com/mizaakez/Steam-Library/actions/workflows/android-apk.yml"><img src="https://github.com/mizaakez/Steam-Library/actions/workflows/android-apk.yml/badge.svg" alt="Android build"></a>
    <a href="https://github.com/mizaakez/Steam-Library/releases"><img src="https://img.shields.io/github/v/release/mizaakez/Steam-Library?label=latest%20stable" alt="Latest stable release"></a>
    <a href="LICENSE"><img src="https://img.shields.io/badge/license-MIT-green.svg" alt="MIT License"></a>
    <img src="https://img.shields.io/badge/platform-Android-3DDC84?logo=android&logoColor=white" alt="Android">
  </p>
</div>

> **Project notice:** Steam Library is an independently maintained modification based on an original APK shared by **@techguy019 on TikTok**. It is not an official @techguy019 release, the official Steam client, or a product affiliated with, endorsed by, or sponsored by Valve Corporation.

## About the project

Steam Library uses @techguy019's original Android APK as its starting point. This repository is where the project is maintained, customized, documented, and prepared for distribution.

The goal is to preserve the original app's foundation while developing a more polished and consistent experience through ongoing interface improvements, configuration changes, fixes, and project documentation.

## Original source and credit

- **Original APK source:** @techguy019 on TikTok
- **Project name:** Steam Library
- **Maintained version:** This repository's modified build
- **Repository:** [mizaakez/Steam-Library](https://github.com/mizaakez/Steam-Library)

Credit for the original APK belongs to @techguy019. This repository does not claim authorship of the original application or of third-party assets and components included in it. Any modifications made for this project are maintained separately from the original release.

## Features

| Category | Features |
| --- | --- |
| **Game library** | Add, edit, remove, search, sort, and filter entries in a personal collection. |
| **Organization** | Group games into collections, manage favorites, and hide selected entries. |
| **Artwork** | Customize game covers, icons, banners, and other artwork. |
| **Steam information** | Look up App IDs and open supported Steam profile, Store, DLC, wishlist, and Community pages. |
| **Android launcher** | Configure package names and hand off launch requests to compatible installed apps. |
| **Personalization** | Use available display options and customize the library experience. |
| **Data management** | Use in-app backup and restore options to manage local library data. |

Some integrations depend on network availability, profile visibility, valid credentials, or external service behavior. Feature availability may vary between builds.

## Installation

Published Android packages are distributed through [GitHub Releases](https://github.com/mizaakez/Steam-Library/releases).

1. Open the Releases page.
2. Select the version you want to install.
3. Download the APK attached to that release.
4. Install it on a compatible Android device.
5. Open Steam Library and follow the in-app setup.

Check each release's notes for version-specific changes and known limitations.

## Build and project files

This repository contains the files and workflows used to maintain the modified project. The Android APK distributed to users is published separately through GitHub Releases.

The repository's GitHub Actions workflow can package the available application source into a test APK. A workflow artifact is intended for testing and should not automatically be treated as an official or production release.

## Technology

- Android application packaging
- HTML, CSS, and JavaScript components where applicable
- Capacitor-based Android build workflow
- GitHub Actions for automated builds
- Local device storage for personal library data
- Optional Steam and artwork service integrations

## Scope and limitations

Steam Library is an independent Android library interface and launcher based on the original APK credited above. It is not a replacement for the official Steam client.

- It does not install or run Windows PC games.
- It does not bypass purchases, platform restrictions, or account requirements.
- It does not grant access to games beyond the integrations explicitly configured by the user.
- Android launch handoff is limited to compatible apps installed on the device.
- Steam-related information may require network access, public profile information, or optional service credentials.

## Privacy and security

Optional integrations may use Steam profile information, Steam Web API credentials, SteamGridDB artwork credentials, and Store region preferences.

Never commit API keys, passwords, access tokens, signing credentials, or private account information. Keep signing files outside the repository and review the [Security Policy](SECURITY.md) before reporting a vulnerability.

## Development

This project may use AI-assisted tools for implementation, documentation, debugging, and interface iteration. All modifications should be reviewed and tested before being treated as stable.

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

The repository's [MIT License](LICENSE) applies to the original work in this repository to the extent the maintainer has the rights to license it. It does not automatically relicense the original APK, third-party assets, trademarks, or components supplied by others. Their respective rights and terms continue to apply.

---

<div align="center">
  <sub>Steam and its trademarks are the property of Valve Corporation. The Steam logo is shown for identification only and does not imply endorsement or affiliation. Original APK credit: @techguy019 on TikTok.</sub>
</div>
