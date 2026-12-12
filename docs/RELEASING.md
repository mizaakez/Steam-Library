# Preparing a GitHub Release

The repository remains private. APK distribution uses GitHub Releases, and unverified builds are published as pre-releases.

## Prepare the source and package

1. Update the active root-level `index.html`.
2. Confirm the APK is the package intended to accompany that source.
3. Prefer an app-declared version when the app exposes one. Until then, use a date-based name.
4. Use the exact filename format `Steam-Library-YYYY.MM.DD.apk`.
5. Add the APK under `releases/` and commit the source and APK together on `main`.
6. Update `docs/CHANGELOG.md` with factual changes only.

## Automatic publishing

When an APK is added or updated under `releases/`, `.github/workflows/publish-release.yml`:

- reads the date or version from the APK filename;
- creates a tag in the format `build-YYYY.MM.DD`;
- creates a GitHub pre-release;
- attaches the APK as a release asset.

For example, `releases/Steam-Library-2026.12.12.apk` becomes the `build-2026.12.12` pre-release. The repository copy is retained as the workflow's source asset.

## Verify before promoting

1. Open the repository's **Actions** tab and confirm **Publish Android Test Release** completed successfully.
2. Open the generated release and confirm the expected APK is attached.
3. Download and install the APK on a compatible Android device.
4. Test startup, navigation, library management, and Android app handoff.
5. Record known issues in the changelog.
6. Keep the release marked as a pre-release until those checks are complete. Promote it to a regular release only after validation.

Do not upload keystores, signing passwords, API keys, access tokens, or private user data. Never change the repository visibility as part of publishing.
