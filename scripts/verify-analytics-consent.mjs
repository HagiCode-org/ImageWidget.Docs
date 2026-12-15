import path from "node:path"
import fs from "node:fs"
import { fileURLToPath } from "node:url"

// Analytics stay on with HagiLight's defaults, the same defaults as the other docs sites in this family. The built site must offer each provider through
// the consent popup, and no page may load the Google tag directly: a static loader would run before a visitor accepts.
export const PROVIDERS = ["googleAnalytics", "fiftyOneLa", "posthog"]
export const SHARED_MEASUREMENT_ID = "G-EN03FMT2Q4"
const STATIC_GOOGLE_LOADER = "googletagmanager.com/gtag/js"

function listHtml(dir) {
  const files = []
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name)
    if (entry.isDirectory()) files.push(...listHtml(full))
    else if (entry.name.endsWith(".html")) files.push(full)
  }
  return files
}

// Returns a list of problems; an empty list means the consent gate is wired on the built site.
export function checkAnalyticsConsent(distDir) {
  const pages = listHtml(distDir).map((file) => ({
    file: path.relative(distDir, file).replace(/\\/g, "/"),
    text: fs.readFileSync(file, "utf8"),
  }))
  const problems = []
  for (const page of pages) {
    if (page.text.includes(STATIC_GOOGLE_LOADER)) problems.push(`${page.file}: static Google tag loader, must be behind consent`)
  }
  for (const provider of PROVIDERS) {
    if (!pages.some((page) => page.text.includes(`data-hagilight-analytics="${provider}"`))) {
      problems.push(`no page offers ${provider} through the consent popup`)
    }
  }
  if (!pages.some((page) => page.text.includes(SHARED_MEASUREMENT_ID))) {
    problems.push(`shared measurement ID ${SHARED_MEASUREMENT_ID} is not in the built site`)
  }
  return problems
}

const isMain = process.argv[1] !== undefined && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)
if (isMain) {
  const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..")
  const dist = path.join(root, "dist")
  if (!fs.existsSync(dist)) {
    console.error("dist/ is missing: run the build first.")
    process.exit(1)
  }
  const problems = checkAnalyticsConsent(dist)
  if (problems.length > 0) {
    for (const problem of problems) console.error(problem)
    console.error(`Analytics consent check failed: ${problems.length} problem(s).`)
    process.exit(1)
  }
  console.log("Analytics consent check passed: every provider sits behind the consent popup and no page loads the Google tag directly.")
}
