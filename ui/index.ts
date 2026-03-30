const routes: Record<string, (req: Request) => Response | Promise<Response>> = {
    "/": () => {
        return new Response("Hello there!");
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
    console.log(`Request:  ${req.url} | IP: ${req.headers.get("host")}`);
    console.log(`User-Agent:  ${req.headers.get("user-agent")}`);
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
