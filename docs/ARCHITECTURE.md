# Architecture

## Current application

The current application entry point is the root-level `index.html`. It contains the HTML structure, styles, and application JavaScript in one self-contained file. The Android build workflow copies this file into the Capacitor web directory and packages it in an Android WebView.

## Preserved earlier source

The `assets/css/style.css` and `assets/js/app.js` files are retained from an earlier split-file revision. They are kept for reference and recovery of earlier implementation details. The current `index.html` does not load these files, so edits to them do not change the current app.

Do not delete or replace the preserved files without first confirming whether a future refactor will use them.

## Android packaging

The workflow at `.github/workflows/android-apk.yml`:
1. Checks out the repository.
2. Sets up Java and Node.js.
3. Copies `index.html` into `www/index.html`.
4. Installs Capacitor and creates the Android project.
5. Builds a debug APK with Gradle.
6. Uploads the APK as a GitHub Actions artifact.

The workflow produces a test package. It does not create a signed production release.

## External services

Steam profile, Store, and artwork information may depend on external network services and credentials. The app should communicate unavailable services clearly and must not expose API credentials in source control.

## Product boundaries

Steam Library is an unofficial library interface and Android launcher. It is not the Steam desktop client, does not run Windows executables, and does not grant access to Steam accounts or games beyond the integrations explicitly configured by the user.


## Versioned Android releases

APK files added to `releases/` using the `Steam-Library-YYYY.MM.DD.apk` naming format are published by `.github/workflows/publish-release.yml`. The workflow creates a date-based tag (`build-YYYY.MM.DD`) and a GitHub pre-release, then attaches the APK as a release asset.

The APK remains in the repository as the workflow's source asset. Release publication does not certify that the APK and HTML source were rebuilt together or that the package has passed physical-device testing. Those checks remain part of the release validation process.
