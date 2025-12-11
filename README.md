# VirtualCam Web to APK

This project is a web-based Virtual Camera Simulator. It allows users to simulate a camera interface and substitute the real camera feed with a gallery image without requiring root access (by running as a standalone app).

## Features
1.  **Mock Camera UI:** Looks like a real camera app.
2.  **No Root Required:** Works as a standard web application or wrapped Android app.
3.  **Gallery Substitution:** Users can upload a photo from their gallery directly inside the Camera view or via Settings.
4.  **Instant Toggle:** Switch between "Real Camera" and "Virtual Image" instantly.

---

## 📱 How to Convert to APK (Android App)

To turn this React code into an installable `.apk` file, we recommend using **Capacitor**.

### Prerequisites
*   Node.js installed on your computer.
*   Android Studio installed (for building the APK).

### Step-by-Step Guide

#### 1. Initialize Project & Install Dependencies
Open your terminal in the project folder:

```bash
# Install dependencies
npm install

# Install Capacitor core
npm install @capacitor/core
npm install @capacitor/cli --save-dev
npm install @capacitor/android
```

#### 2. Build the React App
Convert the React code into static HTML/JS/CSS files:

```bash
npm run build
```
*(Note: Ensure your `package.json` build script is set to output to a `dist` or `build` folder).*

#### 3. Initialize Capacitor
```bash
npx cap init
```
*   **Name:** VirtualCam
*   **Package ID:** com.virtualcam.app
*   **Web Asset Dir:** `dist` (or `build`, depending on your Vite/Webpack config)

#### 4. Add Android Platform
```bash
npx cap add android
```

#### 5. Sync Code
Copy the built web assets into the Android project:
```bash
npx cap sync
```

#### 6. Add Camera Permissions
Capacitor needs permission to use the camera.
1.  Open `android/app/src/main/AndroidManifest.xml`.
2.  Add these lines inside the `<manifest>` tag:

```xml
<uses-permission android:name="android.permission.CAMERA" />
<uses-permission android:name="android.permission.READ_EXTERNAL_STORAGE" />
```

#### 7. Build the APK
Open Android Studio via Capacitor:
```bash
npx cap open android
```
1.  Wait for Gradle to sync.
2.  Go to **Build** > **Build Bundle(s) / APK(s)** > **Build APK**.
3.  Once finished, locate the APK file (usually in `android/app/build/outputs/apk/debug/`).
4.  Transfer this APK to your phone and install it!

---

## 🛠 Usage Instructions

1.  **Open the App.**
2.  Click **"Open Camera App"** (or configure settings first).
3.  **Permissions:** Allow Camera access when prompted.
4.  **Upload Image:** Click the **Image Icon** (bottom left) in the camera view to pick a photo from your gallery.
5.  **Status:** The app will automatically switch to "Virtual Cam Active".
6.  **Capture:** Press the shutter button. The resulting photo will be your uploaded image instead of the real camera feed.
