# NEXVADORAQ Android App

Android WebView app for the NEXVADORAQ startup platform.

- Package: `com.nexvadoraq.app`
- App version: `1.4` (versionCode 5)
- Android compile SDK / target SDK: 36 (Android 16)
- Minimum Android: 6.0 (API 23)
- Website: https://ashok16-cell.github.io/Nexvador/

## Build Release AAB
1. Open the **Actions** tab in this repository.
2. Select **Build NEXVADORAQ AAB**.
3. Open the latest successful run.
4. Download the `NEXVADORAQ-release-aab` artifact.

The workflow verifies the Firebase Android configuration and builds the release Android App Bundle. If release keystore secrets are not configured, the generated AAB is unsigned and is not ready for Play Store upload.

## Release signing
Configure these GitHub Actions repository secrets to enable signing:
- `ANDROID_KEYSTORE_BASE64`: Base64-encoded release keystore file
- `ANDROID_KEYSTORE_PASSWORD`: keystore password
- `ANDROID_KEY_ALIAS`: key alias
- `ANDROID_KEY_PASSWORD`: key password

Keep the keystore and passwords private and backed up securely. Firebase Phone OTP is not implemented in this WebView project; enabling Phone sign-in in Firebase alone will not add OTP functionality to the app.

## Current app scope
This repository currently contains a WebView wrapper that opens the NEXVADORAQ website. It does not contain the full native worker-booking functionality described in the product plan.
