# Android Release Assets

This directory contains the versioned Android APK packages published through GitHub Releases.

## Filename format

Use semantic versioning:

`Steam-Library-vMAJOR.MINOR.PATCH.apk`

The first stable package is planned as:

`Steam-Library-v1.0.0.apk`

## Publishing behavior

When a versioned APK is committed to the `main` branch, the **Publish Steam Library Stable Release** workflow:

1. Selects the highest semantic version in this directory.
2. Creates the matching version tag.
3. Publishes a standard GitHub Release.
4. Marks the release as the latest stable version.
5. Attaches the selected APK.

Commit the APK and its matching root-level `index.html` source together. The release tag should identify the exact source revision used to produce the package.

Do not place keystores, PKCS#12 files, signing passwords, API keys, or other private credentials in this directory.
