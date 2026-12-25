const express = require("express");
const path = require("path");

const app = express();
const PORT = Number(process.env.PORT) || 8080;
const HOST = process.env.K_SERVICE ? "0.0.0.0" : "127.0.0.1";

const rootDir = __dirname;

app.disable("x-powered-by");

// Block serving internal config/server files directly
const blockedPaths = new Set([
  "/server.js",
  "/package.json",
  "/package-lock.json",
  "/bun.lock",
  "/bun.lockb",
  "/firestore.rules",
  "/firebase-blueprint.json",
  "/firebase-applet-config.json",
  "/.firebaserc",
  "/.gcloudignore",
  "/.gitignore"
]);

app.use((req, res, next) => {
  const cleanPath = req.path.replace(/\/+$/, "") || "/";
  if (blockedPaths.has(cleanPath) || cleanPath.startsWith("/src/") || cleanPath.startsWith("/node_modules/")) {
    return res.status(404).send("Not Found");
  }
  next();
});

const faviconSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="14" fill="#0f766e"/><text x="32" y="42" text-anchor="middle" font-family="monospace" font-weight="700" font-size="28" fill="#ffffff">{ }</text></svg>`;

app.get("/favicon.ico", (_req, res) => {
  res.setHeader("Content-Type", "image/svg+xml");
  res.setHeader("Cache-Control", "public, max-age=86400");
  res.status(200).send(faviconSvg);
});

app.use(express.static(rootDir, {
  index: ["index.html"],
  extensions: ["html"]
}));

app.get("/healthz", (_req, res) => {
  res.status(200).json({ status: "ok" });
});

app.use((_req, res) => {
  res.status(404).sendFile(path.join(rootDir, "index.html"));
});

app.listen(PORT, HOST, () => {
  console.log(`Modul Coding listening at http://localhost:${PORT}`);
});
