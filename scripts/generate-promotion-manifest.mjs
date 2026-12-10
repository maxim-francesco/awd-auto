import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, "..");

const businessId = (process.env.MXM_PROMOTIONS_BUSINESS_ID || "").trim();
const verificationToken = (
  process.env.MXM_PROMOTIONS_VERIFICATION_TOKEN || ""
).trim();
const outputPath = path.resolve(
  rootDir,
  process.env.MXM_PROMOTIONS_MANIFEST_OUTPUT ||
    "public/.well-known/mxm-auto-promotions.json",
);

// A production build without integration credentials must not ship a stale
// manifest from an earlier local run.
if (!verificationToken || !businessId) {
  if (fs.existsSync(outputPath)) {
    fs.rmSync(outputPath);
    console.warn(
      "[promotions-manifest] Removed stale manifest; integration credentials are not configured.",
    );
  } else {
    console.warn(
      "[promotions-manifest] Skipped: MXM_PROMOTIONS_BUSINESS_ID and MXM_PROMOTIONS_VERIFICATION_TOKEN are not configured.",
    );
  }
  process.exit(0);
}

const manifest = {
  businessId,
  channel: "WEBSITE",
  contract: "MXM_PUBLIC_PROMOTIONS",
  version: 2,
  verificationToken,
};

fs.mkdirSync(path.dirname(outputPath), { recursive: true });
fs.writeFileSync(outputPath, `${JSON.stringify(manifest, null, 2)}\n`, "utf8");
console.log(`[promotions-manifest] Wrote ${path.relative(rootDir, outputPath)}.`);
