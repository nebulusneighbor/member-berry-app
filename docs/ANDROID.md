# Android

The web app is wrapped with [Capacitor](https://capacitorjs.com/) and built by the
`Android APK` workflow on every push to `main`. The APK is published to the rolling
**`latest` pre-release**.

## Installing on your phone

1. On the phone, open the repo's **Releases → latest** page and download `MemberBerry.apk`.
2. Open the download. If Android asks, allow your browser to *install unknown apps*.
3. Later builds install as updates over the existing app, as long as signing is set up (below).

## One-time: a stable signing key (so updates keep your progress)

Android only lets a new APK replace an installed one if both are signed with the
**same key**. CI runners create a new debug key every run, so without your own key
you'd have to uninstall between versions, which deletes your progress. Create a key
once and store it as repository secrets:

```sh
keytool -genkeypair -v -keystore memberberry.keystore -alias memberberry \
  -keyalg RSA -keysize 2048 -validity 10000
base64 -w0 memberberry.keystore   # on macOS: base64 -i memberberry.keystore
```

Add these under GitHub → Settings → Secrets and variables → Actions:

| Secret | Value |
|---|---|
| `ANDROID_KEYSTORE_BASE64` | the base64 output |
| `ANDROID_KEYSTORE_PASSWORD` | the keystore password |
| `ANDROID_KEY_ALIAS` | `memberberry` |

Keep `memberberry.keystore` backed up somewhere safe, outside the repo. It is gitignored.

## Your data

Progress is stored in the app's WebView storage on the device. Use **Settings →
Export / Copy backup** regularly. Uninstalling the app deletes local data.

## Local builds

Requires the Android SDK and JDK 21:

```sh
npm install
npm run android:init   # first time: generates android/
npm run android:apk    # → android/app/build/outputs/apk/debug/app-debug.apk
```

The `android/` folder is generated in CI and gitignored for now. Commit it once you
need native customization (app icon, splash screen, notifications, plugins).
