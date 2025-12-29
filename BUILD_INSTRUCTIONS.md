# Genering an Android Build (APK)

I have configured the project for EAS Build with a `preview` profile that generates an installable APK.

## Prerequisites
1.  **Expo Account**: You need an account at [expo.dev](https://expo.dev/signup).
2.  **EAS CLI**: This is already available via `npx`.

## Steps to Build

1.  **Login to EAS**:
    Run the following command in your terminal and follow the prompts to log in:
    ```bash
    npx eas-cli login
    ```

2.  **Run the Build**:
    I have added a shortcut script. Run:
    ```bash
    npm run build:android
    ```
    
    Alternatively, run the full command:
    ```bash
    npx eas-cli build -p android --profile preview
    ```

3.  **Process**:
    - The CLI will ask to link the project to your Expo account (say Yes).
    - It will ask to generate a Keystore (say Yes).
    - The build will run in the cloud.
    - Once finished, you will get a link to download the `.apk`.

## Note
This build is for **Android**. If you need iOS, you need a paid Apple Developer account for standard builds, or use `expo-go` for testing.
