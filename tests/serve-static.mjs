import { createServer } from "node:http";
import { createReadStream, statSync } from "node:fs";
import { resolve, extname, sep } from "node:path";

const root = resolve("out");
const contentTypes = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".txt": "text/plain; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".pdf": "application/pdf",
  ".xml": "application/xml",
  ".woff2": "font/woff2",
  ".webp": "image/webp",
};
const port = Number(process.env.METHOD_PREVIEW_PORT ?? 4173);
const host = process.env.METHOD_PREVIEW_HOST ?? "127.0.0.1";
createServer((request, response) => {
  let path, stats;
  try {
    const address = new URL(request.url, "http://localhost");
    path = resolve(root, "." + decodeURIComponent(address.pathname));
    if (path !== root && !path.startsWith(root + sep))
      throw new Error("Outside export");
    stats = statSync(path);
    if (stats.isDirectory()) {
      if (!address.pathname.endsWith("/")) {
        response.writeHead(308, {
          location: address.pathname + "/" + address.search,
        });
        response.end();
        return;
      }
      path = resolve(path, "index.html");
      stats = statSync(path);
    }
    if (!stats.isFile()) throw new Error("Not a file");
  } catch {
    path = resolve(root, "404.html");
    try {
      stats = statSync(path);
    } catch {
      response.writeHead(404);
      response.end();
      return;
    }
    response.statusCode = 404;
  }
  response.setHeader(
    "Content-Type",
    contentTypes[extname(path)] ?? "application/octet-stream",
  );
  response.setHeader("Content-Length", stats.size);
  if (request.method === "HEAD") response.end();
  else createReadStream(path).pipe(response);
}).listen(port, host, () =>
  console.log("Serving out/ at http://" + host + ":" + port),
);
