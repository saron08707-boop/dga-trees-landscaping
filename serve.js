// Tiny static file server for local preview only.
const root = new URL(".", import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, "$1");
const types = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".webp": "image/webp",
  ".jpg": "image/jpeg",
  ".png": "image/png",
  ".svg": "image/svg+xml",
};

Bun.serve({
  hostname: "127.0.0.1",
  port: 5173,
  async fetch(req) {
    const path = decodeURIComponent(new URL(req.url).pathname);
    const file = Bun.file(root + (path === "/" ? "index.html" : path.replace(/^\//, "")));
    if (!(await file.exists())) return new Response("Not found", { status: 404 });
    const ext = "." + (file.name || "").split(".").pop();
    return new Response(file, { headers: { "content-type": types[ext] || "application/octet-stream" } });
  },
});
console.log("serving on http://127.0.0.1:5173");
