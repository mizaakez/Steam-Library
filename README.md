# Steam Library

A Steam-inspired Android game library with a desktop-style interface, Steam profile integration, customizable artwork, and collection management.

> **Project status:** Private development. GitHub Pages is not enabled.

## Overview

Steam Library brings a personal game collection into one interface. It combines library organization, game details, Steam-connected features, and display and personalization options.

The current application source is the self-contained [index.html](index.html) file. It includes the interface styles and application scripts.

## Features

### Library management
- Add, edit, and remove games.
- Organize games into collections.
- Mark games as favorites or hide them from the main library.
- Search, filter, sort, and browse recent activity.

### Steam integration
- Link a Steam profile and sync available public profile information.
- Look up Steam App IDs.
- Open Steam Store pages, DLC information, and Community Hubs.
- Browse and manage a wishlist.

### Personalization
- Set custom game covers, icons, banners, and logos.
- Adjust library display options and tile sizes.
- Use Big Picture mode for a larger library view.

### Activity and data
- Review game activity and available playtime information.
- Back up and restore library data.
- Configure Steam and artwork integration settings.

Some Steam information depends on profile privacy, network access, and valid API credentials.

## Android test builds

A debug APK is built automatically by GitHub Actions when the app source or Android build workflow changes on `main`. To download it:

1. Open the repository's [Actions](../../actions) page.
2. Open the latest **Build Android APK** run.
3. Under **Artifacts**, download `steam-library-debug-apk` and extract the APK.
4. Install the APK on a compatible Android device.

You can also start a build manually from the **Build Android APK** workflow using **Run workflow**. These are unsigned debug builds for testing, not Play Store releases.

## Repository structure

~~~text
Steam-Library/
├── .github/
│   └── ISSUE_TEMPLATE/
├── docs/
│   ├── CHANGELOG.md
│   ├── ROADMAP.md
│   └── RELEASING.md
├── index.html
├── README.md
├── CONTRIBUTING.md
├── SECURITY.md
├── LICENSE
└── .gitignore
~~~

## Configuration

Optional integrations can be configured inside the application, including:
- Steam profile link
- Steam Web API key
- SteamGridDB artwork API key
- Store region

Keep API keys private. Do not commit credentials, personal tokens, signing keys, or private configuration files.

## Development

See [CONTRIBUTING.md](CONTRIBUTING.md) for contribution guidelines, [docs/ROADMAP.md](docs/ROADMAP.md) for planned work, and [docs/CHANGELOG.md](docs/CHANGELOG.md) for project changes.

## License

This project is licensed under the MIT License. See [LICENSE](LICENSE).

## Disclaimer

Steam is a trademark of Valve Corporation. Steam Library is an independent project and is not affiliated with, endorsed by, or sponsored by Valve Corporation.
