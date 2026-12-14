# Architecture

## Application overview

Steam Library is a self-contained web application packaged for Android. The current application source lives in the repository root at index.html and includes the page structure, styles, and application JavaScript.

The Android package presents the web application in a Capacitor-managed WebView. The project does not currently maintain a checked-in native Android project; the GitHub Actions workflow creates the Android project during each build.

## Application entry point

The root-level index.html is the source used by the Android build workflow.

The application provides a desktop-inspired library interface with responsive behavior, local game organization, optional service integrations, and Android app handoff for configured package names.

The main entry point is intentionally self-contained. The assets/css/style.css and assets/js/app.js files are preserved from an earlier split-file revision. They are not loaded by the current entry point and should be treated as historical reference material unless a deliberate refactor updates the build process.

## Runtime and data

The application runs in the browser or in the Android WebView supplied by Capacitor. Personal library data is stored locally on the device, with backup and restore functionality exposed through the application.

Some information is retrieved from external services. Availability can depend on network access, profile visibility, service response formats, region settings, and optional credentials configured by the user.

Credentials must not be embedded in public source code or committed to the repository.

## Android packaging

The Build Android APK workflow:

1. Checks out the repository.
2. Configures Java and Node.js.
3. Copies the root-level index.html into the Capacitor web directory.
4. Installs Capacitor 7 and creates the Android project.
5. Synchronizes the web assets.
6. Builds a debug APK with Gradle.
7. Uploads the APK as a GitHub Actions artifact.

This workflow creates a test package. It does not sign a production release or prove that every feature works on a physical device.

## Release publishing

The Publish Steam Library Early Access Release workflow watches for versioned APK files named Steam-Library-vMAJOR.MINOR.PATCH.apk in the releases directory. It selects the highest semantic version, creates the matching version tag, and publishes a GitHub pre-release.

The versioned APK and the root-level application source at the tagged commit form the release snapshot. Date-named historical packages are not selected by the current semantic-version publishing workflow.

## Product boundaries

Steam Library is an unofficial library interface and Android launcher. It is not the Steam desktop client, does not execute Windows games, and does not grant access to Steam accounts or games beyond the integrations explicitly configured by the user.
