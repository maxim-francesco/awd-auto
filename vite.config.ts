import fs from "node:fs";
import type { IncomingMessage, ServerResponse } from "node:http";
import path from "path";
import { defineConfig, loadEnv, type Plugin } from "vite";
import react from "@vitejs/plugin-react-swc";
import { componentTagger } from "lovable-tagger";

const MANIFEST_PATH = "/.well-known/mxm-auto-promotions.json";

function isValidManifest(value: unknown): boolean {
  if (!value || typeof value !== "object") return false;
  const manifest = value as Record<string, unknown>;
  return (
    typeof manifest.businessId === "string" &&
    manifest.businessId.length > 0 &&
    manifest.channel === "WEBSITE" &&
    manifest.contract === "MXM_PUBLIC_PROMOTIONS" &&
    manifest.version === 2 &&
    typeof manifest.verificationToken === "string" &&
    manifest.verificationToken.length > 0
  );
}

function promotionManifestPlugin(manifestFile?: string): Plugin {
  const handleManifest = (
    req: IncomingMessage,
    res: ServerResponse,
    next: () => void,
    staticFallback?: string,
  ) => {
    const requestPath = (req.url || "").split("?")[0];
    if (requestPath !== MANIFEST_PATH) {
      next();
      return;
    }

    res.setHeader("Content-Type", "application/json; charset=utf-8");
    res.setHeader("Cache-Control", "no-store");

    if (req.method !== "GET" && req.method !== "HEAD") {
      res.statusCode = 405;
      res.end(JSON.stringify({ error: "Method not allowed" }));
      return;
    }

    const manifestSource =
      manifestFile ||
      (staticFallback && fs.existsSync(staticFallback)
        ? staticFallback
        : undefined);

    if (!manifestSource) {
      res.statusCode = 404;
      res.end(JSON.stringify({ error: "Promotion manifest is not configured" }));
      return;
    }

    try {
      const manifest = JSON.parse(
        fs.readFileSync(path.resolve(manifestSource), "utf8"),
      );
      if (!isValidManifest(manifest)) {
        throw new Error("Invalid promotion manifest shape.");
      }
      res.statusCode = 200;
      res.end(JSON.stringify(manifest));
    } catch {
      // Never fall through to the SPA HTML fallback: the backend must receive
      // either valid JSON or a JSON error.
      res.statusCode = 500;
      res.end(JSON.stringify({ error: "Promotion manifest is unavailable" }));
    }
  };

  return {
    name: "mxm-promotion-manifest",
    configureServer(server) {
      server.middlewares.use((req, res, next) =>
        handleManifest(req, res, next),
      );
    },
    configurePreviewServer(server) {
      // Always claim the manifest path so an unconfigured preview returns a
      // JSON 404 instead of the SPA HTML fallback. A build-generated manifest
      // in dist remains servable without re-supplying the build environment.
      const builtManifest = path.resolve(
        "dist",
        ".well-known",
        "mxm-auto-promotions.json",
      );
      server.middlewares.use((req, res, next) =>
        handleManifest(req, res, next, builtManifest),
      );
    },
  };
}

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), "");
  const manifestFile =
    process.env.MXM_PROMOTIONS_MANIFEST_FILE ||
    env.MXM_PROMOTIONS_MANIFEST_FILE ||
    undefined;

  return {
    server: {
      host: "::",
      port: 5176,
    },
    plugins: [
      react(),
      mode === "development" && componentTagger(),
      promotionManifestPlugin(manifestFile),
    ].filter(Boolean),
    resolve: {
      alias: {
        "@": path.resolve(__dirname, "./src"),
      },
    },
  };
});
