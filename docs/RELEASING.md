# Preparing a GitHub Release

Use GitHub Releases for Android APK distribution. Keep generated APKs out of the source tree.

## Before publishing
1. Confirm the APK is the build you intend to distribute.
2. Install it on a test device and verify that it launches.
3. Check the app's version information and use that exact version for the tag.
4. Update docs/CHANGELOG.md with the changes included in the build.

## Create the release
1. Open the repository on GitHub.
2. Open **Releases** and choose **Draft a new release**.
3. Create a tag that matches the app version, for example vX.Y.Z.
4. Use a clear title such as **Steam Library X.Y.Z**.
5. Add a short summary of the changes and any known limitations.
6. Attach the matching APK file to the release upload area.
7. If the build is for testing, mark the release as a pre-release.
8. Publish the release when the build is ready for its intended audience.

## After publishing
- Verify the APK appears in the release assets.
- Test the download link from the release page.
- Confirm the README installation instructions point to the Releases page.
- Keep the source and APK version numbers aligned.

Do not upload keystores, signing passwords, API keys, or private user data.