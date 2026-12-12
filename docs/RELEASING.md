# Preparing a GitHub Release

The repository is public. APK distribution uses GitHub Releases. Early Access builds remain marked as pre-releases until installation and device testing are completed.

## Prepare the source and package

1. Update the active root-level `index.html`.
2. Confirm the APK is the package intended to accompany that source.
3. Use a semantic version in the filename: `Steam-Library-vMAJOR.MINOR.PATCH.apk`.
4. Add the APK under `releases/` and commit the source and APK together on `main`.
5. Update `docs/CHANGELOG.md` with factual changes only.

## Automatic publishing

When a versioned APK is added under `releases/`, `.github/workflows/publish-release.yml`:

- selects the highest versioned `Steam-Library-v*.apk` package;
- creates the matching version tag, such as `v0.1.1`;
- creates a public GitHub Early Access pre-release;
- attaches the APK as a release asset.

The workflow uses the tagged commit, so the release contains the matching `index.html` source and APK. The repository copy is retained under `releases/`.

## Verify before promoting

1. Open the repository's **Actions** tab and confirm **Publish Steam Library Early Access Release** completed successfully.
2. Open the generated release and confirm the expected APK is attached.
3. Download and install the APK on a compatible Android device.
4. Test startup, navigation, library management, and Android app handoff.
5. Record known issues in the changelog.
6. Keep the release marked as a pre-release until those checks are complete. Promote it to a regular release only after validation.

Do not upload keystores, signing passwords, API keys, access tokens, or private user data.
