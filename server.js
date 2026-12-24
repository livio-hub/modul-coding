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
