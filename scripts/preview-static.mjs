import { createReadStream, existsSync, statSync } from "node:fs";
import http from "node:http";
import path from "node:path";

const PORT = Number.parseInt(process.env.PORT ?? "3100", 10);
const OUT_DIR = path.resolve("out");

const MIME_TYPES = {
  ".html": "text/html; charset=utf-8",
  ".js": "application/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".txt": "text/plain; charset=utf-8",
  ".xml": "application/xml; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".webp": "image/webp",
  ".jpg": "image/jpeg",
  ".woff2": "font/woff2",
  ".woff": "font/woff",
  ".ico": "image/x-icon",
};

const SECURITY_HEADERS = {
  "Content-Security-Policy":
    "default-src 'self'; script-src 'self' 'unsafe-inline' https://static.cloudflareinsights.com; style-src 'self' 'unsafe-inline'; font-src 'self' data:; img-src 'self' data: https:; connect-src 'self' https://api.web3forms.com https://cloudflareinsights.com; form-action 'self' https://api.web3forms.com; frame-ancestors 'none'; base-uri 'self'; object-src 'none'",
  "X-Content-Type-Options": "nosniff",
  "X-Frame-Options": "DENY",
  "Referrer-Policy": "strict-origin-when-cross-origin",
  "Permissions-Policy": "camera=(), microphone=(), geolocation=(), interest-cohort=()",
  "Cross-Origin-Opener-Policy": "same-origin",
};

function resolveStaticFile(urlPathname) {
  const clean = decodeURIComponent(urlPathname.split("?")[0] ?? "/").replace(/\/+$/, "") || "/";
  const relative = clean === "/" ? "index.html" : clean.replace(/^\/+/, "");
  const candidates = [
    path.join(OUT_DIR, relative),
    path.join(OUT_DIR, `${relative}.html`),
    path.join(OUT_DIR, relative, "index.html"),
  ];

  for (const candidate of candidates) {
    const resolved = path.resolve(candidate);
    if (!resolved.startsWith(OUT_DIR)) continue;
    if (existsSync(resolved) && statSync(resolved).isFile()) {
      return { filePath: resolved, status: 200 };
    }
  }

  const notFound = path.join(OUT_DIR, "404.html");
  if (existsSync(notFound)) {
    return { filePath: notFound, status: 404 };
  }
  return { filePath: null, status: 404 };
}

const CONSOLIDATED_REDIRECTS = new Map([
  ["/glossary/spoofing/", "/dictionary/spoofing"],
  ["/dictionary/mtu", "/learn/mtu-mss-and-pmtud"],
  ["/dictionary/mtu/", "/learn/mtu-mss-and-pmtud"],
  ["/glossary/mtu", "/learn/mtu-mss-and-pmtud"],
  ["/glossary/mtu/", "/learn/mtu-mss-and-pmtud"],
  ["/dictionary/dpdp-act", "/standards/dpdp-act"],
  ["/dictionary/dpdp-act/", "/standards/dpdp-act"],
  ["/glossary/dpdp-act", "/standards/dpdp-act"],
  ["/glossary/dpdp-act/", "/standards/dpdp-act"],
  ["/dictionary/soc-2", "/standards/soc-2"],
  ["/dictionary/soc-2/", "/standards/soc-2"],
  ["/glossary/soc-2", "/standards/soc-2"],
  ["/glossary/soc-2/", "/standards/soc-2"],
  ["/dictionary/tcp-3-way-handshake", "/learn/tcp-three-way-handshake"],
  ["/dictionary/tcp-3-way-handshake/", "/learn/tcp-three-way-handshake"],
  ["/glossary/tcp-3-way-handshake", "/learn/tcp-three-way-handshake"],
  ["/glossary/tcp-3-way-handshake/", "/learn/tcp-three-way-handshake"],
  ["/dictionary/quic-http3", "/learn/quic-protocol-and-http3"],
  ["/dictionary/quic-http3/", "/learn/quic-protocol-and-http3"],
  ["/glossary/quic-http3", "/learn/quic-protocol-and-http3"],
  ["/glossary/quic-http3/", "/learn/quic-protocol-and-http3"],
  ["/dictionary/iso-27001", "/standards/iso-27001"],
  ["/dictionary/iso-27001/", "/standards/iso-27001"],
  ["/glossary/iso-27001", "/standards/iso-27001"],
  ["/glossary/iso-27001/", "/standards/iso-27001"],
  ["/dictionary/owasp-asvs", "/standards/owasp-web-asvs"],
  ["/dictionary/owasp-asvs/", "/standards/owasp-web-asvs"],
  ["/glossary/owasp-asvs", "/standards/owasp-web-asvs"],
  ["/glossary/owasp-asvs/", "/standards/owasp-web-asvs"],
]);

const server = http.createServer((req, res) => {
  const rawPathname = decodeURIComponent((req.url ?? "/").split("?")[0] ?? "/");
  const consolidatedTarget = CONSOLIDATED_REDIRECTS.get(rawPathname);
  if (consolidatedTarget) {
    res.writeHead(301, { Location: consolidatedTarget, ...SECURITY_HEADERS });
    res.end();
    return;
  }
  if (rawPathname === "/glossary" || rawPathname === "/glossary/") {
    res.writeHead(301, { Location: "/dictionary", ...SECURITY_HEADERS });
    res.end();
    return;
  }
  if (rawPathname.startsWith("/glossary/")) {
    const rest = rawPathname.slice("/glossary/".length);
    res.writeHead(301, { Location: `/dictionary/${rest}`, ...SECURITY_HEADERS });
    res.end();
    return;
  }
  if (rawPathname === "/blog" || rawPathname === "/blog/" || rawPathname.startsWith("/blog/")) {
    res.writeHead(301, { Location: "/cases", ...SECURITY_HEADERS });
    res.end();
    return;
  }
  if (
    rawPathname === "/resources" ||
    rawPathname === "/resources/" ||
    rawPathname.startsWith("/resources/")
  ) {
    res.writeHead(301, { Location: "/standards", ...SECURITY_HEADERS });
    res.end();
    return;
  }
  if (rawPathname === "/networks" || rawPathname === "/networks/") {
    res.writeHead(301, { Location: "/basics/networks", ...SECURITY_HEADERS });
    res.end();
    return;
  }
  if (rawPathname.startsWith("/networks/")) {
    const rest = rawPathname.slice("/networks/".length);
    res.writeHead(301, { Location: `/basics/networks/${rest}`, ...SECURITY_HEADERS });
    res.end();
    return;
  }
  if (rawPathname === "/security-basics" || rawPathname === "/security-basics/") {
    res.writeHead(301, { Location: "/basics/security", ...SECURITY_HEADERS });
    res.end();
    return;
  }
  if (rawPathname.startsWith("/security-basics/")) {
    const rest = rawPathname.slice("/security-basics/".length);
    res.writeHead(301, { Location: `/basics/security/${rest}`, ...SECURITY_HEADERS });
    res.end();
    return;
  }

  const { filePath, status } = resolveStaticFile(req.url ?? "/");
  if (!filePath) {
    res.writeHead(404, { "Content-Type": "text/plain; charset=utf-8", ...SECURITY_HEADERS });
    res.end("Not Found");
    return;
  }

  const ext = path.extname(filePath).toLowerCase();
  const mime = MIME_TYPES[ext] ?? "application/octet-stream";
  res.writeHead(status, { "Content-Type": mime, ...SECURITY_HEADERS });
  createReadStream(filePath).pipe(res);
});

server.listen(PORT, "127.0.0.1", () => {
  console.log(`Static Cloudflare Pages preview ready at http://localhost:${PORT}`);
});
