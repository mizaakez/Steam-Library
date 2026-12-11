# Steam Library

A Steam-inspired Android game library with a desktop-style interface, Steam profile integration, customizable artwork, and collection management.

> **Project status:** Private development. The repository is not published as a website.

## Overview

Steam Library brings a personal game collection into one interface. It combines library organization, game details, Steam-connected features, and a range of display and personalization options.

The main application source is [index.html](index.html). Android installation packages are maintained separately from the web source.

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
- Use Big Picture mode for a larger, simplified library view.

### Activity and data
- Review game activity and available playtime information.
- Back up and restore library data.
- Configure Steam and artwork integration settings.

Some Steam information depends on profile privacy, network access, and valid API credentials.

## Android installation

The Android APK is distributed separately from the source code. When a project release is available:

1. Open the repository's [Releases](../../releases) page.
2. Download the APK attached to the release.
3. Install it on a compatible Android device.

For now, this repository remains private and no public website is enabled.

## Source layout

~~~text
Steam-Library/
├── .github/
│   └── ISSUE_TEMPLATE/
├── assets/
│   ├── css/
│   └── js/
├── docs/
│   ├── CHANGELOG.md
│   └── ROADMAP.md
├── index.html
├── README.md
├── CONTRIBUTING.md
├── LICENSE
└── .gitignore
~~~

The current uploaded application is self-contained in index.html; the assets/ directory is retained for future modular source organization.

## Configuration

Optional integrations can be configured inside the application, including:
- Steam profile link
- Steam Web API key
- SteamGridDB artwork API key
- Store region

Keep API keys private. Do not commit credentials, personal tokens, or private configuration files.

## Development

See [CONTRIBUTING.md](CONTRIBUTING.md) for contribution guidelines and [docs/ROADMAP.md](docs/ROADMAP.md) for planned project work.

## License

This project is licensed under the MIT License. See [LICENSE](LICENSE).

## Disclaimer

Steam is a trademark of Valve Corporation. Steam Library is an independent project and is not affiliated with, endorsed by, or sponsored by Valve Corporation.
