import "dotenv/config";
import express from "express";
import { createServer } from "http";
import { createExpressMiddleware } from "@trpc/server/adapters/express";
import { registerOAuthRoutes } from "./oauth";
import { publicPlatformScript } from "./publicConfig";
import { appRouter } from "../routers";
import { createContext } from "./context";
import { serveStatic, setupVite } from "./vite";
import { getDb } from "../db";
import { siteSettings } from "../../drizzle/schema";
import { registerPasswordAuthRoutes } from "./passwordAuth";

async function startServer() {
  const app = express();
  const server = createServer(app);
  // Configure body parser with larger size limit for file uploads
  app.use(express.json({ limit: "50mb" }));
  app.use(express.urlencoded({ limit: "50mb", extended: true }));
  app.get("/api/health", (_req, res) => res.json({ status: "ok" }));
  app.get("/manifest.webmanifest", async (_req, res) => {
    try {
      const db = await getDb();
      const settings = db ? await db.select().from(siteSettings) : [];
      const values = Object.fromEntries(settings.map(s => [s.settingKey, s.settingValue]));
      const appName = JSON.parse(values.appName ?? '"DayVault — Everyday Helper"');
      const iconUrl = JSON.parse(values.appIconUrl ?? '"/dayvault-icon.svg"');
      const themeColors = JSON.parse(values.themeColors ?? '{"primary":"#28594a","background":"#f7f7f1"}');
      res.set("Cache-Control", "no-store").type("application/manifest+json").json({
        id: "/", name: appName, short_name: appName.slice(0, 12), start_url: "/app",
        scope: "/", display: "standalone", orientation: "portrait-primary",
        background_color: themeColors.background ?? "#f7f7f1", theme_color: themeColors.primary ?? "#28594a",
        description: "A private home for everyday items, routines and family memories.",
        icons: [{ src: iconUrl, sizes: "any", type: iconUrl.endsWith(".svg") ? "image/svg+xml" : undefined, purpose: "any maskable" }],
      });
    } catch { res.status(500).json({ error: "manifest_unavailable" }); }
  });
  app.get("/api/platform/config.js", (_req, res) => {
    res.set("Cache-Control", "no-store").type("application/javascript").send(publicPlatformScript());
  });
  registerOAuthRoutes(app);
  await registerPasswordAuthRoutes(app);
  // tRPC API
  app.use(
    "/api/trpc",
    createExpressMiddleware({
      router: appRouter,
      createContext,
    })
  );
  // development mode uses Vite, production mode uses static files
  if (process.env.NODE_ENV === "development") {
    await setupVite(app, server);
  } else {
    serveStatic(app);
  }

  const port = Number(process.env.PORT || "3000");
  if (!Number.isInteger(port) || port < 1 || port > 65535) throw new Error("Invalid PORT");
  server.on("error", error => { console.error("Server failed:", error.message); process.exit(1); });
  server.listen(port, "0.0.0.0", () => console.log(`Server listening on port ${port}`));
}

startServer().catch(error => { console.error(error); process.exit(1); });
