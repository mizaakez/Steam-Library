# Steam Library

**A Steam-inspired game library and Android launcher.**

Steam Library is an independent project for organizing a personal game collection in a familiar desktop-style interface, managing game artwork, connecting available Steam information, and launching supported Android apps.

> **Project status:** Public Early Access. The repository and GitHub release downloads are public. This is an early software release and should be treated as a work in progress.

## Project at a glance

- **Platform:** Android, with a responsive desktop-style interface
- **Application entry point:** [index.html](index.html)
- **Android packaging:** Capacitor and GitHub Actions
- **Data storage:** Local device storage, with backup and restore options in the app
- **Distribution:** Public, versioned GitHub Early Access pre-releases

## Features

### Game library
- Add, edit, and remove entries in a personal library.
- Organize games into collections and favorites.
- Search, filter, sort, and browse the collection.
- Customize game covers, icons, banners, and other artwork.
- View game details and recent activity.

### Launcher experience
- Use a desktop-inspired Steam-style layout on Android.
- Configure supported Android app package names for launch handoff.
- Browse a personal game collection in a unified interface.
- Use an expanded Big Picture-style view where available.

### Steam-connected information
- Configure a Steam profile and view information available through the connected profile.
- Look up Steam App IDs and open related Store pages, DLC information, and Community Hubs.
- Browse wishlist-related information where supported.
- Configure optional Steam and artwork service credentials in the app.

Availability depends on network access, profile privacy, valid credentials, and the capabilities of the connected services.

## Important scope and limitations

Steam Library is **not the official Steam client** and is not a replacement for Steam. It does not install or run Windows PC games, bypass platform restrictions, or provide access to paid games. Game launching is limited to supported Android app handoff on the device. Steam-related information and external links require the relevant service to be available.

The project is not affiliated with, endorsed by, or sponsored by Valve Corporation.

## Repository layout

```text
Steam-Library/
├── .github/
│   ├── ISSUE_TEMPLATE/
│   └── workflows/
│       ├── android-apk.yml
│       └── publish-release.yml
├── assets/
│   ├── css/style.css       # Preserved earlier split stylesheet
│   └── js/app.js           # Preserved earlier split application script
├── docs/
│   ├── ARCHITECTURE.md
│   ├── CHANGELOG.md
│   ├── ROADMAP.md
│   └── RELEASING.md
├── releases/
│   ├── Steam-Library-v0.1.1.apk      # Current Early Access package
│   └── Steam-Library-2026.12.12.apk  # Earlier automated test build
├── index.html              # Current self-contained application
├── README.md
├── CONTRIBUTING.md
├── SECURITY.md
├── LICENSE
└── .gitignore
```

The current application is self-contained in `index.html`. The files under `assets/` are retained from an earlier split-file version for project history and reference; they are not loaded by the current entry point.

## Current Early Access release

The latest maintainer-uploaded Android package and its matching updated `index.html` source are published as **v0.1.1 — Early Access**.

- [Download Steam Library v0.1.1 — Early Access](https://github.com/mizaakez/Steam-Library/releases/tag/v0.1.1)
- APK asset: `Steam-Library-v0.1.1.apk`
- Source: the root-level `index.html` at the tagged release commit.

The Android packaging workflow completed successfully for this source revision. The attached APK has not been independently installed or verified on a physical Android device in this workflow, so the release remains marked as a pre-release. A successful CI build confirms packaging, not that every feature works correctly.

The older `v0.1.0` and date-based `build-2026.12.12` releases are retained as previous builds. Use v0.1.1 for the current Early Access package.

The **Build Android APK** workflow remains available for a fresh CI build from the current `index.html`:

1. Open the repository's [Actions page](../../actions).
2. Select **Build Android APK** and choose **Run workflow**.
3. Download the `steam-library-debug-apk` artifact from the completed run.
4. Extract the APK and test it on a compatible Android device.

CI workflow artifacts expire after 14 days. GitHub Release assets remain attached to their release.

## Configuration and privacy

Optional integrations may use:
- Steam profile information
- Steam Web API credentials
- SteamGridDB artwork credentials
- Store region preferences

Keep API keys, passwords, access tokens, signing keys, and personal account information out of commits, screenshots, issue reports, and shared logs. Review profile privacy settings before enabling any connected feature.

## Development approach and AI disclosure

Steam Library is an **AI-assisted, vibe-coded project**. AI tools have been used to help with implementation, code generation, debugging, documentation, and interface iteration. The project is guided and reviewed by its maintainer, who makes the product decisions and tests changes.

As with any AI-assisted software, generated code can contain mistakes or incomplete behavior. Features should be tested on a real device before being treated as stable. Contributions, corrections, and practical bug reports are welcome.

## Development

- [Architecture and application structure](docs/ARCHITECTURE.md)
- [Changelog and development history](docs/CHANGELOG.md)
- [Development roadmap](docs/ROADMAP.md)
- [Release preparation](docs/RELEASING.md)
- [Contribution guidelines](CONTRIBUTING.md)
- [Security policy](SECURITY.md)

## License

This project is distributed under the MIT License. See [LICENSE](LICENSE).

---

*Steam is a trademark of Valve Corporation. Steam Library is an independent, unofficial project.*
