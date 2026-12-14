# Stable Release Guide

This guide describes how to prepare, validate, and publish stable Steam Library Android releases.

## Release requirements

Before publishing a stable release:

1. Review the root-level `index.html` application source.
2. Build the APK from the exact source revision intended for release.
3. Confirm the APK is installable and test core behavior on a compatible Android device.
4. Record user-visible changes and known issues in `docs/CHANGELOG.md`.
5. Confirm that the APK and source are committed together.
6. Verify that no API keys, passwords, signing credentials, or personal data are included in the commit.

## Version the APK

Use the semantic-version filename format:

`Steam-Library-vMAJOR.MINOR.PATCH.apk`

The first stable release is planned as:

`releases/Steam-Library-v1.0.0.apk`

Commit the APK and its matching `index.html` source together on the `main` branch. The release tag must identify the exact source revision used to produce the package.

## Automatic publishing

A push to `main` that adds or updates a versioned APK under `releases/` starts the **Publish Steam Library Stable Release** workflow.

The workflow:

- Selects the highest semantic-version APK in `releases/`.
- Creates the matching version tag, such as `v1.0.0`.
- Publishes a standard GitHub Release (not a pre-release).
- Marks the release as the latest stable release.
- Attaches the selected APK as a release asset.

The workflow does not build or sign the APK. It publishes the versioned package already committed to the repository.

## Verify the published release

1. Open the repository's Actions page and confirm the publishing workflow completed successfully.
2. Open the generated release and confirm the version, release notes, and APK asset.
3. Download the APK and install it on a compatible Android device.
4. Test startup, navigation, library management, artwork, backup and restore, and Android app handoff.
5. Record test results and known issues in the changelog.

## Signing and credentials

The automated Android build workflow produces a debug APK and is intended for testing. Stable distribution should use the intended release package and signing process.

Keep keystores, PKCS#12 files, signing passwords, API keys, access tokens, and private configuration outside the repository. Never commit signing material or include it in a release asset.
