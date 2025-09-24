import express, { type Express } from "express";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

export function log(message: string, source = "express") {
  const formattedTime = new Date().toLocaleTimeString("en-US", {
    hour: "numeric",
    minute: "2-digit",
    second: "2-digit",
    hour12: true,
  });

  console.log(`${formattedTime} [${source}] ${message}`);
}

export async function setupVite(app: Express) {
  // In development, serve the built files from dist/public
  const publicPath = path.resolve(__dirname, "dist", "public");
  app.use(express.static(publicPath));
  
  // Serve index.html for all non-API routes
  app.use("*", (req, res) => {
    if (!req.originalUrl.startsWith('/api')) {
      res.sendFile(path.resolve(publicPath, "index.html"));
    }
  });
}

export function serveStatic(app: Express) {
  const distPath = path.resolve(__dirname, "dist", "public");
  
  app.use(express.static(distPath));
  
  // fall through to index.html if the file doesn't exist
  app.use("*", (_req, res) => {
    res.sendFile(path.resolve(distPath, "index.html"));
  });
}