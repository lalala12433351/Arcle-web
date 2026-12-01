import { spawn, type ChildProcess } from "node:child_process";
import { existsSync, readdirSync } from "node:fs";
import { mkdir, writeFile } from "node:fs/promises";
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

const { default: puppeteer } = await import("puppeteer");
type Page = Awaited<ReturnType<Awaited<ReturnType<typeof puppeteer.launch>>["newPage"]>>;

const PORT = 4173;
const DIST = path.resolve("dist");
const origin = `http://127.0.0.1:${PORT}`;

const sleep = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

const waitForServer = async () => {
    for (let attempt = 0; attempt < 60; attempt += 1) {
        try {
            const response = await fetch(`${origin}/`);
            if (response.ok) return;
        } catch {
            // Preview is still starting.
        }
        await sleep(250);
    }
    throw new Error("vite preview did not start");
};

const startPreview = () =>
    spawn("npx", ["vite", "preview", "--host", "127.0.0.1", "--port", String(PORT), "--strictPort"], {
        stdio: "inherit",
        cwd: process.cwd(),
    });

const stopPreview = (child: ChildProcess) => {
    if (!child.killed) child.kill("SIGTERM");
};

const outputFile = (route: string) => {
    if (route === "/") return path.join(DIST, "index.html");
    return path.join(DIST, route.slice(1), "index.html");
};

const prerenderRoute = async (page: Page, route: string) => {
    const url = `${origin}${route}`;
    await page.goto(url, { waitUntil: "domcontentloaded", timeout: 45000 });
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

const preview = startPreview();

try {
    await waitForServer();
    const browser = await puppeteer.launch({
        headless: true,
        args: ["--no-sandbox", "--disable-setuid-sandbox", "--disable-dev-shm-usage"],
    });

    try {
        const page = await browser.newPage();
        await page.setRequestInterception(true);
        page.on("request", (request) => {
            const type = request.resourceType();
            const url = request.url();
            if (type === "media" || type === "font" || /\.(mp4|webm|mov)(\?|$)/i.test(url)) {
                request.abort();
                return;
            }
            request.continue();
        });

        for (const route of publicPaths) {
            await prerenderRoute(page, route);
        }
    } finally {
        await browser.close();
    }
} finally {
    stopPreview(preview);
}
