import { StoreReview as StoreReviewRaw } from './addons'

/**
 * Ask macOS to show the App Store's prompt for rating and reviewing the app.
 *
 * For apps distributed through the Mac App Store. The system decides whether the prompt is
 * shown: at most three times in a year for an app, and never to someone who has turned review
 * requests off. There is no way to find out whether it was shown, so don't call this in response
 * to a button being clicked.
 *
 * Does nothing before macOS 10.14.
 */
export function RequestReview(): void {
    StoreReviewRaw.RequestReview()
}
