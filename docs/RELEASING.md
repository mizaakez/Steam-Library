# Release Guide

This guide describes how to prepare, validate, and publish a Steam Library Android release.

## Before preparing a release

1. Update and review the root-level index.html application source.
2. Build the Android package from the exact source revision intended for release.
3. Test installation and core behavior on a compatible Android device.
4. Record user-visible changes and known issues in docs/CHANGELOG.md.
5. Confirm that no API keys, passwords, signing credentials, or private data are included in the commit.

## Version the package

Use the semantic-version filename format:

Steam-Library-vMAJOR.MINOR.PATCH.apk

Place the APK in the releases directory. Commit the source and versioned package together so the tag and release assets identify the same source revision.

## Automatic publishing

A push to main that adds or updates a versioned APK under releases/ starts the Publish Steam Library Early Access Release workflow.

The workflow:

- Selects the highest semantic-version APK in releases.
- Creates the matching version tag, such as v0.1.2.
- Publishes a public GitHub pre-release.
- Attaches the selected APK to the release.

The older date-based test package is retained for reference and is not selected by the current semantic-version workflow.

## Validate the published release

1. Open the repository's Actions page and confirm that the publishing workflow completed successfully.
2. Open the generated GitHub Release and confirm the expected APK is attached.
3. Download the APK and install it on a compatible Android device.
4. Test startup, navigation, library management, artwork, data backup and restore, and Android app handoff.
5. Record test results and known issues in the changelog.
6. Keep the release marked as a pre-release until the release criteria have been met.

## Signing and credentials

The automated Android build produces a debug APK. It does not create a signed production release.

Keep keystores, PKCS#12 files, signing passwords, API keys, access tokens, and private configuration outside the repository. Never upload signing material as a release asset or commit it to source control.
