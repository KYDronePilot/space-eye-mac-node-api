{
    "targets": [
        {
            "target_name": "desktopwallpaper",
            "sources": [],
            "conditions": [
                [
                    "OS==\"mac\"",
                    {
                        "sources": [
                            "cpp/desktopwallpaper.mm",
                            "cpp/storereview.mm"
                        ]
                    }
                ]
            ],
            "include_dirs": [
                "<!@(node -p \"require('node-addon-api').include\")"
            ],
            "libraries": [],
            "defines": [
                "NAPI_DISABLE_CPP_EXCEPTIONS"
            ],
            "xcode_settings": {
                "MACOSX_DEPLOYMENT_TARGET": "10.10",
                # Naming both architectures makes clang build a universal binary (Intel and
                # Apple Silicon), whichever of the two the build machine is
                "OTHER_CPLUSPLUSFLAGS": [
                    "-std=c++14",
                    "-stdlib=libc++",
                    "-arch x86_64",
                    "-arch arm64"
                ],
                "OTHER_LDFLAGS": [
                    "-framework CoreFoundation -framework AppKit",
                    # Weakly linked, since review requests need a newer macOS (10.14) than the
                    # addon as a whole
                    "-weak_framework StoreKit",
                    "-arch x86_64",
                    "-arch arm64"
                ]
            }
        }
    ]
}
