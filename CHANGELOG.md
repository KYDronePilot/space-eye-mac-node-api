# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic
Versioning](https://semver.org/spec/v2.0.0.html).

## [1.2.0] - 2026-12-25

### Added

- `StoreReview.RequestReview()`, which asks macOS to show the App Store's
  prompt for rating and reviewing the app. StoreKit is linked weakly, so the
  addon still loads on versions of macOS without review requests (before
  10.14), where the call does nothing.

## [1.1.0] - 2026-12-24

### Added

- Apple Silicon support. The prebuilt addon is now a universal binary, with
  both the Intel (`x86_64`) and Apple Silicon (`arm64`) architectures in one
  file.
- `npm test`, which checks that the built addon loads and answers calls.

### Changed

- The addon builds with current versions of Node.js, node-gyp and Xcode.
- The workflow uses Node.js 26 and tests the addon on both architectures. It
  runs on pull requests and on every push to master, and publishes only when a
  `v*` tag is pushed, through npm trusted publishing if the package has it set
  up.

## [1.0.2] - 2020-12-25

### Added

- A project license and changelog

## [1.0.1] - 2020-12-25

### Changed

- Cleaned up the project
- Improved documentation/metadata

## [1.0.0] - 2020-12-24

- Initial official release
