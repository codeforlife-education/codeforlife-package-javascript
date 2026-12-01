import { CacheClass } from 'memory-cache';
import { UUID } from 'node:crypto';
import { Express, Request, Response } from 'express';
import { default as http } from 'node:http';
type Mode = "development" | "staging" | "production";
type Options = Partial<{
    mode: Mode;
    port: number;
    base: string;
    forwardUrl: string;
}>;
type HealthStatus = "healthy" | "startingUp" | "shuttingDown" | "unhealthy" | "unknown";
type HealthCheck = {
    healthStatus: HealthStatus;
    additionalInfo: string;
    details?: Array<{
        name: string;
        description: string;
        health: HealthStatus;
    }>;
};
type Render = (path: string) => Promise<{
    head?: string;
    html?: string;
}>;
type MatchesRoute = (path: string) => boolean;
type EntryModule = {
    render: Render;
    matchesRoute?: MatchesRoute;
};
type RenderAndTemplate = [Render, string];
type GetRenderAndTemplate = (path: string) => Promise<RenderAndTemplate>;
type OnServeError = (error: Error) => string | undefined;
type Setup = {
    getEntry: () => Promise<EntryModule>;
    getRenderAndTemplate: GetRenderAndTemplate;
    onServeError: OnServeError;
};
export default class Server {
    envIsProduction: boolean;
    templateHtml: string;
    hostname: string;
    configFile: string;
    mode: Mode;
    port: number;
    base: string;
    forwardUrl?: URL;
    app: Express;
    server: http.Server<typeof http.IncomingMessage, typeof http.ServerResponse>;
    cache: CacheClass<string, any>;
    healthCheckCacheKey: string;
    healthCheckCacheTimeout: number;
    healthCheckStatusCodes: Record<HealthStatus, number>;
    devtoolsWorkspaceUUID: UUID;
    constructor({ mode, port, base, forwardUrl }?: Options);
    getHealthCheck(request: Request): HealthCheck;
    handleHealthCheck(request: Request, response: Response): void;
    /**
     * Whether the request should be rendered by the app (as opposed to being
     * forwarded). Only GET and HEAD requests for one of the app's own routes are
     * rendered. Entry modules that don't export `matchesRoute` are assumed to
     * match every path, so nothing is forwarded.
     */
    shouldRender(request: Request, { getEntry }: Setup): Promise<boolean>;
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
    handleForward(request: Request, response: Response, forwardUrl: URL): void;
    handleServeHtml(request: Request, response: Response, { getRenderAndTemplate, onServeError }: Setup): Promise<void>;
    handleChromeDevTools(request: Request, response: Response): void;
    setUpProduction(): Promise<Setup>;
    setUpDevelopment(): Promise<Setup>;
    run(): Promise<void>;
}
export {};
