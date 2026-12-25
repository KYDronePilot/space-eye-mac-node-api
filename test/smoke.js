/**
 * Checks that the built package loads in the Node.js process running this script and that the
 * addon answers calls. The addon is a universal binary, so run this once with an Intel build of
 * Node.js and once with an Apple Silicon one to cover both halves.
 *
 * Nothing is changed: the script reads the wallpaper settings and makes one call to set a
 * wallpaper on a display that doesn't exist. The review request is only checked to be there,
 * never called, since calling it can put a prompt on the screen.
 */
const assert = require('assert')
const { execFileSync } = require('child_process')
const path = require('path')

const ADDON = path.join(__dirname, '..', 'dist', 'addons', 'desktopwallpaper.node')
const INVALID_DISPLAY_ID = -1

/**
 * Get the IDs of the connected displays.
 * @return Display IDs, or none if they can't be read (for example with no display attached)
 */
function getDisplayIDs() {
    try {
        const report = JSON.parse(
            execFileSync('system_profiler', ['SPDisplaysDataType', '-json'], { encoding: 'utf8' })
        )
        return report.SPDisplaysDataType.flatMap((card) => card.spdisplays_ndrvs || [])
            .map((display) => parseInt(display._spdisplays_displayID, 16))
            .filter((id) => !Number.isNaN(id))
    } catch (error) {
        return []
    }
}

const architectures = execFileSync('lipo', ['-archs', ADDON], { encoding: 'utf8' })
    .trim()
    .split(' ')
    .sort()
assert.deepStrictEqual(
    architectures,
    ['arm64', 'x86_64'],
    'the addon must be built for both Intel and Apple Silicon'
)

// Set in CI, so that a run meant for one architecture can't pass on the other
if (process.env.EXPECTED_ARCH) {
    assert.strictEqual(process.arch, process.env.EXPECTED_ARCH)
}

const { DesktopWallpaper, StoreReview } = require('..')
console.log(`Addon loaded in ${process.arch} Node.js ${process.version}`)

assert.strictEqual(DesktopWallpaper.GetWallpaperPathForScreen(INVALID_DISPLAY_ID), '')
assert.throws(
    () => DesktopWallpaper.GetWallpaperOptionsForScreen(INVALID_DISPLAY_ID),
    /displayID likely invalid/
)
assert.throws(
    () =>
        DesktopWallpaper.SetWallpaper(INVALID_DISPLAY_ID, '/nonexistent.jpg', {
            imageScaling: DesktopWallpaper.ImageScaling.proportionallyUpOrDown,
            allowClipping: false,
            desktopFillColor: { red: 0, green: 0, blue: 0, alpha: 1 },
        }),
    /Invalid displayID/
)

// Not called: see the note at the top
assert.strictEqual(typeof StoreReview.RequestReview, 'function')

// Reported for information only: a display listed here isn't always one that AppKit can see
for (const displayID of getDisplayIDs()) {
    const wallpaperPath = DesktopWallpaper.GetWallpaperPathForScreen(displayID)
    console.log(`Display ${displayID}: ${wallpaperPath === '' ? 'not readable' : wallpaperPath}`)
}

console.log('OK')
