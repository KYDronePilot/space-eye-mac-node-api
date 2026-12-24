# SpaceEye Mac Node API

Native Mac API for [SpaceEye app](https://github.com/KYDronePilot/SpaceEye), to
set multi-monitor wallpaper images.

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
