#include "storereview.h"

#import <AppKit/AppKit.h>
#import <StoreKit/StoreKit.h>

// Bundle identifier of the system process that presents the App Store's review prompt
static NSString *const kReviewPromptBundleIdentifier = @"com.apple.storeuid";

Napi::Value StoreReviewAPI::RequestReview(const Napi::CallbackInfo& info) {
    Napi::Env env = info.Env();

    // There is no review prompt before macOS 10.14
    if (@available(macOS 10.14, *)) {
        // The prompt is shown by another process. Since macOS 14, an app has to hand over
        // activation for that process to come to the front, or the prompt opens behind the
        // windows of other apps when the app asking is a background (LSUIElement) app.
        if (@available(macOS 14.0, *)) {
            if ([NSApp respondsToSelector:@selector(yieldActivationToApplicationWithBundleIdentifier:)]) {
                [NSApp yieldActivationToApplicationWithBundleIdentifier:kReviewPromptBundleIdentifier];
            }
        }

        // `+[SKStoreReviewController requestReview]` is deprecated since macOS 15. Its replacement,
        // `AppStore.requestReview(in:)`, only exists in Swift and needs an `NSViewController`, so
        // it can't be called from here. The deprecated method is the only one there is for
        // Objective-C++, and the warning about it is silenced for this one call.
#pragma clang diagnostic push
#pragma clang diagnostic ignored "-Wdeprecated-declarations"
        [SKStoreReviewController requestReview];
#pragma clang diagnostic pop
    }

    return env.Undefined();
}

Napi::Object StoreReviewAPI::Init(Napi::Env env, Napi::Object exports) {
    exports.Set("RequestReview", Napi::Function::New(env, StoreReviewAPI::RequestReview));
    return exports;
}
