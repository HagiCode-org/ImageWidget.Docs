import { test } from "node:test"
import assert from "node:assert/strict"
import fs from "node:fs"
import os from "node:os"
import path from "node:path"

import { checkAnalyticsConsent, SHARED_MEASUREMENT_ID } from "../scripts/verify-analytics-consent.mjs"

const consentPage = (providers) =>
  `<html><body>${providers.map((name) => `<script type="application/json" data-hagilight-analytics="${name}">{"measurementId":"${SHARED_MEASUREMENT_ID}"}</script>`).join("")}</body></html>`

test("analytics consent: passes when each provider is offered behind the popup and no static loader is rendered", () => {
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "imagewidget-consent-"))
  try {
    fs.writeFileSync(path.join(tmp, "index.html"), consentPage(["googleAnalytics", "fiftyOneLa", "posthog"]), "utf8")
    fs.writeFileSync(path.join(tmp, "404.html"), "<html><body>plain landing page</body></html>", "utf8")
    assert.deepEqual(checkAnalyticsConsent(tmp), [])
  } finally {
    fs.rmSync(tmp, { recursive: true, force: true })
  }
})

test("analytics consent: fails on a static Google loader and on a provider that is not offered", () => {
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "imagewidget-consent-"))
  try {
    const loader = "https" + "://www.googletagmanager.com/gtag/js" // built at runtime so this test file names no host
    fs.writeFileSync(path.join(tmp, "index.html"), `${consentPage(["googleAnalytics", "fiftyOneLa"])}<script src="${loader}"></script>`, "utf8")
    const problems = checkAnalyticsConsent(tmp)
    assert.ok(problems.some((problem) => problem.startsWith("index.html: static Google tag loader")))
    assert.ok(problems.includes("no page offers posthog through the consent popup"))
  } finally {
    fs.rmSync(tmp, { recursive: true, force: true })
  }
})
