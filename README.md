# SpaceEye Mac Node API

Native Mac API for [SpaceEye app](https://github.com/KYDronePilot/SpaceEye), to
set multi-monitor wallpaper images and request App Store reviews.

## Info

This package utilizes the
[`node-addon-api`](https://github.com/nodejs/node-addon-api) to interface NodeJS
directly with `AppKit`'s
[`NSWorkspace`](https://developer.apple.com/documentation/appkit/nsworkspace?language=objc)
in Objective-C, to set the wallpaper on macOS computers. This package is
designed specifically for use with the [SpaceEye
app](https://github.com/KYDronePilot/SpaceEye).

The package ships a prebuilt universal binary for Intel and Apple Silicon Macs,
so nothing is compiled on install.

## Store review

`StoreReview.RequestReview()` asks macOS to show the App Store's prompt for
rating and reviewing the app, with StoreKit's
[`SKStoreReviewController`](https://developer.apple.com/documentation/storekit/skstorereviewcontroller?language=objc).

```ts
import { StoreReview } from 'space-eye-mac-node-api'

StoreReview.RequestReview()
```

- It is for apps distributed through the Mac App Store. Call it on the main
  thread, which is where the main process of an Electron app runs its
  JavaScript.
- The system decides whether the prompt is shown: at most three times in a
  year for an app, and never to someone who has turned review requests off.
  Nothing is returned, because there is no way to find out whether it was
  shown. For the same reason, Apple asks that it isn't called in response to a
  button being clicked.
- From macOS 14, the app first yields activation to the process that shows the
  prompt. Without that, the prompt of an app with no Dock icon opens behind the
  windows of other apps.
- It does nothing before macOS 10.14, where there is no such prompt.
- `requestReview` is deprecated since macOS 15. The replacement only exists in
  Swift and needs a view controller, so it can't be called from this addon.

## Development

Building needs Xcode or its command line tools. Either kind of Mac builds the
binary for both architectures.

```bash
npm install
npm run build
npm test
```

`npm test` only covers the architecture of the Node.js that runs it. The
workflow runs it under both.

## Related

- [SpaceEye](https://github.com/KYDronePilot/SpaceEye) - The main SpaceEye app
- [space-eye-icons](https://github.com/KYDronePilot/space-eye-icons) - Icons for
  SpaceEye app
- [SpaceEyeSatelliteConfig](https://github.com/KYDronePilot/SpaceEyeSatelliteConfig) -
  Config of available satellite views for SpaceEye app
- [space-eye-windows-node-api](https://github.com/KYDronePilot/space-eye-windows-node-api) -
  Native Windows API for SpaceEye app, to set multi-monitor wallpaper images
