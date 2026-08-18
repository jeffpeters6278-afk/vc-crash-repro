# react-native-vision-camera `<Camera>` SIGABRT crash — minimal reproduction

Reproduces a crash where mounting `<Camera>` from `react-native-vision-camera@5.2.2` crashes
the app instantly with `SIGABRT` (`__assert_rtn`) inside the library's own generated
`HybridPreviewViewProps` constructor (the `previewOutput` prop). See `app/index.tsx` for the
entire reproduction — it's a single ~35-line file.

## Environment

| | |
|---|---|
| react-native-vision-camera | 5.2.2 (latest) |
| react-native-nitro-modules | 0.36.5 |
| react-native | 0.81.5 |
| expo | ~54.0.33 (SDK 54) |
| New Architecture | enabled |
| Platform tested | iOS (iPhone 13, iOS 18.6.2), via EAS Build cloud (no local Mac available) |

## How to reproduce

1. `npm install`
2. `eas build --profile development --platform ios` (or `npx expo run:ios` if you have a Mac/Xcode
   locally — this project was built via EAS cloud since the original reporter doesn't have a Mac)
3. Install on a real device, grant camera permission when prompted.
4. App crashes immediately with SIGABRT as `<Camera>` mounts.

## What's notable

- Crashes with `outputs={[]}` — **no** frame output, photo output, or any other output attached.
- Crashes whether `device` is a resolved `CameraDevice` object (`useCameraDevice('back')`, as used
  here) or a raw position string (`"back"`) — tried both, no difference.
- The headless `useCamera({ isActive, device, outputs: [] })` hook — i.e. never rendering `<Camera>`/
  mounting `PreviewView` at all — does **not** crash. The crash is isolated entirely to mounting the
  `<Camera>` view itself.

Full crash logs and stack trace are in the linked GitHub issue.
