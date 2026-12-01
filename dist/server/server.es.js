import { Cache as p } from "memory-cache";
import { randomUUID as m } from "node:crypto";
import f from "express";
import c from "node:fs/promises";
import l from "node:http";
import u from "node:https";
import v from "node:path";
import { pathToFileURL as w } from "node:url";
const d = /* @__PURE__ */ new Set([
  "connection",
  "keep-alive",
  "proxy-authenticate",
  "proxy-authorization",
  "proxy-connection",
  "te",
  "trailer",
  "transfer-encoding",
  "upgrade"
]);
class D {
  envIsProduction;
  templateHtml;
  hostname;
  configFile;
  mode;
  port;
  base;
  forwardUrl;
  app;
  server;
  cache;
  healthCheckCacheKey;
  healthCheckCacheTimeout;
  healthCheckStatusCodes;
  devtoolsWorkspaceUUID;
  constructor({ mode: s, port: a, base: e, forwardUrl: t } = {}) {
    this.envIsProduction = process.env.NODE_ENV === "production", this.templateHtml = "", this.hostname = this.envIsProduction ? "0.0.0.0" : "127.0.0.1", this.configFile = "./vite.config.ts", this.mode = s || process.env.MODE || "development", this.port = a || (process.env.PORT ? Number(process.env.PORT) : this.envIsProduction ? 8080 : 5173), this.base = e || process.env.BASE || "", t = t || process.env.FORWARD_URL, t && (this.forwardUrl = new URL(t)), this.app = f(), this.server = l.createServer(this.app), this.cache = new p(), this.healthCheckCacheKey = "health-check", this.healthCheckCacheTimeout = 3e4, this.healthCheckStatusCodes = {
      // The app is running normally.
      healthy: 200,
      // The app is performing app-specific initialisation which must
      // complete before it will serve normal application requests
      // (perhaps the app is warming a cache or something similar). You
      // only need to use this status if your app will be in a start-up
      // mode for a prolonged period of time.
      startingUp: 503,
      // The app is shutting down. As with startingUp, you only need to
      // use this status if your app takes a prolonged amount of time
      // to shutdown, perhaps because it waits for a long-running
      // process to complete before shutting down.
      shuttingDown: 503,
      // The app is not running normally.
      unhealthy: 503,
      // The app is not able to report its own state.
      unknown: 503
    }, this.devtoolsWorkspaceUUID = m();
  }
  // @ts-expect-error unused var
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  getHealthCheck(s) {
    return {
      healthStatus: "healthy",
      additionalInfo: "All healthy."
    };
  }
  handleHealthCheck(s, a) {
    let e = this.cache.get(
      this.healthCheckCacheKey
    );
    if (e === null) {
      const t = this.getHealthCheck(s);
      t.healthStatus !== "healthy" && console.warn(`health check: ${JSON.stringify(t)}`), e = {
        appId: process.env.APP_ID || "REPLACE_ME",
        healthStatus: t.healthStatus,
        lastCheckedTimestamp: (/* @__PURE__ */ new Date()).toISOString(),
        additionalInformation: t.additionalInfo,
        startupTimestamp: (/* @__PURE__ */ new Date()).toISOString(),
        appVersion: process.env.APP_VERSION || "REPLACE_ME",
        details: t.details || []
      }, this.cache.put(
        this.healthCheckCacheKey,
        e,
        this.healthCheckCacheTimeout
      );
    }
    a.status(this.healthCheckStatusCodes[e.healthStatus]).json(e);
  }
  /**
   * Whether the request should be rendered by the app (as opposed to being
   * forwarded). Only GET and HEAD requests for one of the app's own routes are
   * rendered. Entry modules that don't export `matchesRoute` are assumed to
   * match every path, so nothing is forwarded.
   */
  async shouldRender(s, { getEntry: a }) {
    if (s.method !== "GET" && s.method !== "HEAD") return !1;
    const { matchesRoute: e } = await a();
    return e ? e(s.path.replace(this.base, "") || "/") : !0;
  }
  /**
   * Forward the request to `this.forwardUrl` and stream the response back.
   *
   * The request's method, path, query, headers (including cookies) and body are
   * forwarded as-is, except the Host header, which is set to the target's host
   * so the target's load balancer routes the request correctly. The original
   * host, protocol and client IP are passed on in the X-Forwarded-* headers so
   * the target can still see them (e.g. Django's USE_X_FORWARDED_HOST).
   *
   * The response's status, headers (including Set-Cookie) and body are
   * returned as-is. Because cookies are set by the response the browser
   * receives from this server, they belong to this server's host.
   */
  handleForward(s, a, e) {
    const t = new URL(s.originalUrl, e), o = {};
    Object.entries(s.headers).forEach(([h, i]) => {
      d.has(h) || (o[h] = i);
    }), o.host = t.host, o["x-forwarded-host"] = s.headers["x-forwarded-host"] ?? s.headers.host, o["x-forwarded-proto"] = s.headers["x-forwarded-proto"] ?? s.protocol, o["x-forwarded-for"] = [
      s.headers["x-forwarded-for"],
      s.ip
    ].filter(Boolean).join(", ");
    const r = (t.protocol === "https:" ? u : l).request(
      t,
      { method: s.method, headers: o },
      (h) => {
        a.status(h.statusCode ?? 502), Object.entries(h.headers).forEach(([i, n]) => {
          n !== void 0 && !d.has(i) && a.setHeader(i, n);
        }), h.pipe(a);
      }
    );
    r.on("error", (h) => {
      console.error(`Failed to forward request to ${t.href}.`, h), a.headersSent ? a.destroy(h) : a.status(502).end();
    }), s.pipe(r);
  }
  async handleServeHtml(s, a, { getRenderAndTemplate: e, onServeError: t }) {
    try {
      const o = s.originalUrl.replace(this.base, ""), [r, h] = await e(o), i = await r(o), n = h.replace("<!--app-head-->", i.head ?? "").replace("<!--app-html-->", i.html ?? "");
      a.status(200).set({ "Content-Type": "text/html" }).send(n);
    } catch (o) {
      if (o instanceof Error) {
        console.error(o.stack);
        const r = t(o);
        a.status(500).end(r);
      }
    }
  }
  // @ts-expect-error unused var
  handleChromeDevTools(s, a) {
    if (this.envIsProduction)
      a.status(404).json({});
    else {
      const e = process.env.LOCAL_WORKSPACE_PATH;
      let t, o;
      e ? (t = 200, o = {
        workspace: {
          uuid: this.devtoolsWorkspaceUUID,
          root: e
        }
      }) : (t = 404, o = { error: "Local workspace path not configured." }), a.status(t).json(o);
    }
  }
  async setUpProduction() {
    const s = (await import("compression")).default, a = (await import("sirv")).default;
    this.templateHtml = await c.readFile("./dist/client/index.html", "utf-8"), this.app.use(s()), this.app.use(this.base, a("./dist/client", { extensions: [] }));
    const e = w(
      v.resolve("./dist/server/entry-server.js")
    ).href, t = async () => await import(e);
    return {
      getEntry: t,
      getRenderAndTemplate: async () => {
        const { render: o } = await t(), r = this.templateHtml;
        return [o, r];
      },
      onServeError: () => {
      }
    };
  }
  async setUpDevelopment() {
    const { createServer: s } = await import("vite");
    try {
      await c.stat(this.configFile);
    } catch {
      this.configFile = "/workspace/frontend/vite.config.ts";
    }
    const a = await s({
      configFile: this.configFile,
      server: {
        middlewareMode: !0,
        hmr: { server: this.server }
      },
      appType: "custom",
      base: this.base,
      mode: this.mode
    });
    this.app.use(a.middlewares);
    const e = async () => await a.ssrLoadModule("/src/entry-server.tsx");
    return {
      getEntry: e,
      getRenderAndTemplate: async (t) => {
        const { render: o } = await e();
        let r = await c.readFile("./index.html", "utf-8");
        return r = await a.transformIndexHtml(t, r), [o, r];
      },
      onServeError: (t) => (a.ssrFixStacktrace(t), t.stack)
    };
  }
  async run() {
    const s = this.envIsProduction ? await this.setUpProduction() : await this.setUpDevelopment();
    this.app.get("/health-check", (e, t) => {
      this.handleHealthCheck(e, t);
    }), this.app.get(
      "/.well-known/appspecific/com.chrome.devtools.json",
      (e, t) => {
        this.handleChromeDevTools(e, t);
      }
    );
    const a = this.forwardUrl;
    a && this.app.use(
      async (e, t, o) => {
        try {
          await this.shouldRender(e, s) ? o() : this.handleForward(e, t, a);
        } catch (r) {
          o(r);
        }
      }
    ), this.app.get("/{*splat}", async (e, t) => {
      await this.handleServeHtml(e, t, s);
    }), this.server.listen(this.port, this.hostname, () => {
      let e = `Server started.
url: http://${this.hostname}:${this.port}
environment: ${process.env.NODE_ENV}
`;
      this.forwardUrl && (e += `forwarding unmatched requests to: ${this.forwardUrl}
`), this.envIsProduction || (e += `mode: ${this.mode}
config file: ${this.configFile}
`), console.log(e);
    });
  }
}
export {
  D as default
};
//# sourceMappingURL=server.es.js.map
