# Android release assets

Store public Early Access APKs here using semantic version filenames:

`Steam-Library-vMAJOR.MINOR.PATCH.apk`

For example:

`Steam-Library-v0.1.1.apk`

A push of a versioned APK to this folder starts **Publish Steam Library Early Access Release**. The workflow selects the highest semantic version, creates the matching `vX.Y.Z` GitHub pre-release, and attaches the APK. Keep each APK paired with the corresponding root-level `index.html` source revision.
