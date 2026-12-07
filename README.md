# NEXVADORAQ Android App

Android WebView app connected to the live NEXVADORAQ HireHub website.

- Package: `com.nexvadoraq.app`
- App version: `1.5` (versionCode 6)
- Android compile SDK / target SDK: 36 (Android 16)
- Minimum Android: 6.0 (API 23)
- Live HireHub website: https://nexvadoraq.web.app/
- Android app opens the live HireHub website inside WebView.

## Build Release AAB
1. Open the **Actions** tab in this repository.
2. Select **Build NEXVADORAQ AAB**.
3. Open the latest successful run.
4. Download the `NEXVADORAQ-release-aab` artifact.

The workflow verifies the Firebase Android configuration and builds the release Android App Bundle. Check the workflow result and signing certificate before uploading to Play Console.

## Release signing
The GitHub Actions workflow uses these repository secrets:
- `ANDROID_KEYSTORE_BASE64`: Base64-encoded release keystore file
- `ANDROID_KEYSTORE_PASSWORD`: keystore password
- `ANDROID_KEY_ALIAS`: key alias
- `ANDROID_KEY_PASSWORD`: key password

Keep the keystore and passwords private and backed up securely.

## Authentication and feature scope
The Android app loads the live HireHub web application at `https://nexvadoraq.web.app/`. The current web source documents Email/Password Firebase sign-in. It does **not** implement phone OTP sign-in. Worker booking and job workflows in the website are web features; this WebView wrapper does not independently implement native booking, OTP, background GPS, or push-notification logic. Test all website workflows and Android device behavior before public release.
