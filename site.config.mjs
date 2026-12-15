// The one place that holds the site domain and the outbound product links.
// The production domain is not decided yet; `imagewidget.hagicode.com` is the planned address (see AGENTS.md, deployment status).
export const SITE_URL = "https://imagewidget.hagicode.com"
export const SITE_BASE = "/"

// The product source repository: APK builds, releases and the issue tracker.
export const REPO_URL = "https://github.com/HagiCode-org/image-widget"
export const RELEASES_URL = "https://github.com/HagiCode-org/image-widget/releases"
export const ISSUES_URL = "https://github.com/HagiCode-org/image-widget/issues"

// Google Play listing. The package id is permanent once uploaded (image-widget/PRODUCT.md).
// The listing is not published yet: flip PLAY_STORE_LIVE to true when it goes live and no page needs to change.
export const ANDROID_PACKAGE_ID = "org.hagicode.imagewidget"
export const PLAY_STORE_URL = `https://play.google.com/store/apps/details?id=${ANDROID_PACKAGE_ID}`
export const PLAY_STORE_LIVE = false

// Google Play internal test link. Shown in place of the store listing until PLAY_STORE_LIVE is true.
// Testers must be on the internal testing list in Play Console and open the link with that Google account.
export const PLAY_INTERNAL_TEST_URL = "https://play.google.com/apps/internaltest/4701396010573219214"
