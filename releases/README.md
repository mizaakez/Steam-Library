# Android Release Assets

This directory contains versioned Android APKs published through GitHub Releases.

## Filename format

Use semantic versioning:

Steam-Library-vMAJOR.MINOR.PATCH.apk

Example: Steam-Library-v0.1.2.apk

## Publishing behavior

When a versioned APK is pushed to the main branch, the Publish Steam Library Early Access Release workflow selects the highest semantic version, creates the corresponding version tag, and attaches the APK to a public GitHub pre-release.

Commit the APK and its matching root-level index.html source together. The release tag should identify the exact source revision used to produce the package.

Older date-based builds may remain in this directory for historical reference, but they are not selected by the semantic-version publishing workflow.

Do not place keystores, signing passwords, API keys, or other private credentials in this directory.
