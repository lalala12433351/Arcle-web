import { spawn, type ChildProcess } from "node:child_process";
import { existsSync, readdirSync } from "node:fs";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import { request as httpRequest } from "node:http";
import { createRequire } from "node:module";
import { homedir } from "node:os";
import path from "node:path";
import { publicPaths } from "../src/content/publicRoutes";

const homeCache = path.join(homedir(), ".cache", "puppeteer");
const configured = process.env.PUPPETEER_CACHE_DIR;
const hasChrome = (dir: string) => {
    const chrome = path.join(dir, "chrome");
    return existsSync(chrome) && readdirSync(chrome).length > 0;
};
if (!configured || !hasChrome(configured)) {
    process.env.PUPPETEER_CACHE_DIR = homeCache;
}

const HOST = "127.0.0.1";
const PORT = 4173;
const DIST = path.resolve("dist");
const origin = `http://${HOST}:${PORT}`;
const READY_TIMEOUT_MS = 90_000;
const RETRY_MS = 500;

const sleep = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

const probe = (hostname: string, port: number) =>
    new Promise<boolean>((resolve) => {
        const req = httpRequest(
            {
                hostname,
                port,
                path: "/",
                method: "GET",
                family: hostname === HOST ? 4 : undefined,
                timeout: 2000,
                headers: { host: `${hostname}:${port}` },
            },
            (response) => {
                response.resume();
                resolve(true);
            },
        );
        req.on("error", () => resolve(false));
        req.on("timeout", () => {
            req.destroy();
            resolve(false);
        });
        req.end();
    });

const targetsFor = (reportedUrl: string | null) => {
    const targets = [{ hostname: HOST, port: PORT }];
    if (!reportedUrl) return targets;
    try {
        const url = new URL(reportedUrl);
        const port = Number(url.port || (url.protocol === "https:" ? 443 : 80));
        const hostname = url.hostname === "localhost" ? HOST : url.hostname;
        if (!targets.some((target) => target.hostname === hostname && target.port === port)) {
            targets.unshift({ hostname, port });
        }
    } catch {
        // Keep polling the address we asked Vite to bind.
    }
    return targets;
};

const waitForServer = async (getReportedUrl: () => string | null, hasExited: () => number | null) => {
    const deadline = Date.now() + READY_TIMEOUT_MS;
    while (Date.now() < deadline) {
        const exitCode = hasExited();
        if (exitCode !== null) {
            throw new Error(`vite preview exited before it accepted connections (code ${exitCode})`);
        }
        for (const target of targetsFor(getReportedUrl())) {
            if (await probe(target.hostname, target.port)) {
                return `http://${target.hostname}:${target.port}`;
            }
        }
        await sleep(RETRY_MS);
    }
    const reported = getReportedUrl();
    throw new Error(
        `vite preview did not start at ${origin}${reported ? ` (reported ${reported})` : ""}`,
    );
};

const viteBin = () => {
    const require = createRequire(import.meta.url);
    return path.join(path.dirname(require.resolve("vite/package.json")), "bin", "vite.js");
};

const startPreview = () => {
    const child = spawn(
        process.execPath,
        [viteBin(), "preview", "--host", HOST, "--port", String(PORT), "--strictPort"],
        { cwd: process.cwd(), stdio: ["ignore", "pipe", "pipe"] },
    );

    let reportedUrl: string | null = null;
    let logBuffer = "";
    let exitCode: number | null = null;

    const capture = (chunk: Buffer, stream: NodeJS.WriteStream) => {
        const text = chunk.toString();
        stream.write(text);
        logBuffer = (logBuffer + text).slice(-800);
        const match = logBuffer.match(/https?:\/\/(?:127\.0\.0\.1|localhost|\[[:\da-fA-F]+\])(?::\d+)?/);
        if (match) reportedUrl = match[0];
    };

    child.stdout?.on("data", (chunk: Buffer) => capture(chunk, process.stdout));
    child.stderr?.on("data", (chunk: Buffer) => capture(chunk, process.stderr));
    child.on("exit", (code) => {
        exitCode = code ?? 1;
    });
    child.on("error", (error) => {
        console.error(error);
        exitCode = 1;
    });

    return {
        child,
        getReportedUrl: () => reportedUrl,
        hasExited: () => exitCode,
    };
};

const stopPreview = (child: ChildProcess) => {
    if (!child.killed && child.exitCode === null) child.kill("SIGTERM");
};

const outputFile = (route: string) => {
    if (route === "/") return path.join(DIST, "index.html");
    return path.join(DIST, route.slice(1), "index.html");
};

const publishShells = async () => {
    const shellPath = path.join(DIST, "index.html");
    if (!existsSync(shellPath)) return;
    const shell = await readFile(shellPath);
    for (const route of publicPaths) {
        if (route === "/") continue;
        const file = outputFile(route);
        await mkdir(path.dirname(file), { recursive: true });
        await writeFile(file, shell);
    }
    console.log(`Published ${publicPaths.length - 1} route shells`);
};

const prerenderRoute = async (
    page: {
        goto: (url: string, options: { waitUntil: "domcontentloaded"; timeout: number }) => Promise<unknown>;
        waitForFunction: (fn: () => boolean, options: { timeout: number }) => Promise<unknown>;
        content: () => Promise<string>;
    },
    route: string,
    base: string,
) => {
    await page.goto(`${base}${route}`, { waitUntil: "domcontentloaded", timeout: 45000 });
    await page.waitForFunction(() => {
        const root = document.querySelector("#root");
        const heading = root?.querySelector("h1, h2");
        const text = heading?.textContent?.replace(/\s+/g, " ").trim() ?? "";
        const canonical = document.querySelector('link[rel="canonical"]')?.getAttribute("href") ?? "";
        return text.length > 0 && text !== "Something went wrong." && canonical.startsWith("https://arcle.in");
    }, { timeout: 30000 });

    const html = await page.content();
    const file = outputFile(route);
    await mkdir(path.dirname(file), { recursive: true });
    await writeFile(file, html);
    console.log(`Prerendered ${route}`);
};

await publishShells();

const preview = startPreview();

try {
    console.log(`Waiting for vite preview at ${origin}`);
    const base = await waitForServer(preview.getReportedUrl, preview.hasExited);
    console.log(`vite preview is ready at ${base}`);

    const { default: browserFactory } = await import("puppeteer");
    const executablePath = process.env.PUPPETEER_EXECUTABLE_PATH;
    const browser = await browserFactory.launch({
        headless: true,
        executablePath: executablePath || undefined,
        args: ["--no-sandbox", "--disable-setuid-sandbox", "--disable-dev-shm-usage"],
    });

    try {
        const page = await browser.newPage();
        await page.setRequestInterception(true);
        page.on("request", (request) => {
            const type = request.resourceType();
            const url = request.url();
            if (type === "media" || type === "font" || /\.(mp4|webm|mov)(\?|$)/i.test(url)) {
                void request.abort();
                return;
            }
            void request.continue();
        });

        for (const route of publicPaths) {
            await prerenderRoute(page, route, base);
        }
    } finally {
        await browser.close();
    }
} catch (error) {
    console.error(error instanceof Error ? error.message : error);
    console.error("Prerender skipped. The Vite build in dist is unchanged.");
} finally {
    stopPreview(preview.child);
}
