import { readFileSync } from "fs";
import { join } from "path";

const loadView = (view?: String) => {
    if (view === undefined) view = "index"

    const filepath = join(process.cwd(), "view", view + ".html");
    const html = readFileSync(filepath, "utf-8");
    console.log(`[Server] Redirecting::${view}.html`)

    return new Response(html, {
        headers: { "Content-Type": "text/html" }
    })
}

const routes: Record<string, (req: Request) => Response | Promise<Response>> = {
    "/": () => {
        return loadView();
    },
    "/health": () => {
        return new Response("All fine");
    }
}

const withCORS = (res: Response) => {
    res.headers.set("Access-Control-Allow-Origin", "*");
    res.headers.set("Access-Control-Allow-Methods", "GET, POST, OPTIONS");
    res.headers.set("Access-Control-Allow-Headers", "Content-Type");
    return res;
}

const logRequest = (req: Request) => {
    console.log(`[Server] Request:  ${req.url} | IP: ${req.headers.get("host")}`);
    console.log(`[Server] User-Agent:  ${req.headers.get("user-agent")}`);
}


const server = Bun.serve({
    port: 2323,

    async fetch(req) {
        const url = new URL(req.url);
        logRequest(req);

        const handler = routes[url.pathname];
        const response = handler ? await handler(req) : new Response("Not found", { status: 404 });

        return withCORS(response);

    }
})

console.log(`Server running in the PORT: ${server.port}`);
