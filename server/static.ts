import express, { type Express } from "express";
import fs from "fs";
import path from "path";

export function serveStatic(app: Express) {
  const distPath = path.resolve(__dirname, "public");
  if (!fs.existsSync(distPath)) {
    throw new Error(
      `Could not find the build directory: ${distPath}, make sure to build the client first`,
    );
  }

  app.use(express.static(distPath));

  // Unknown URLs get the SPA shell so the client renders its 404 page, but with
  // a real 404 status so search engines don't index them as soft-404s.
  app.use("*", (_req, res) => {
    res.status(404).sendFile(path.resolve(distPath, "index.html"));
  });
}
