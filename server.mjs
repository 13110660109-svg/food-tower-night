#!/usr/bin/env node
/**
 * 0-dependency static server for the black-and-white jelly game.
 * Run: node server.mjs
 * Phone and computer must be on the same Wi-Fi.
 */
import http from "node:http";
import fs from "node:fs";
import path from "node:path";
import os from "node:os";
import { fileURLToPath } from "node:url";

const ROOT = path.dirname(fileURLToPath(import.meta.url));
const PORT = Number(process.env.PORT || 4173);

const MIME = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".mjs": "text/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".webmanifest": "application/manifest+json; charset=utf-8",
  ".png": "image/png",
  ".svg": "image/svg+xml",
  ".ico": "image/x-icon",
  ".txt": "text/plain; charset=utf-8",
  ".md": "text/markdown; charset=utf-8"
};

function lanAddresses() {
  const list = [];
  const nets = os.networkInterfaces();
  for (const name of Object.keys(nets)) {
    for (const net of nets[name] || []) {
      if (net.family === "IPv4" && !net.internal) list.push(net.address);
    }
  }
  return [...new Set(list)];
}

const server = http.createServer((req, res) => {
  let pathname;
  try {
    pathname = decodeURIComponent((req.url || "/").split("?")[0]);
  } catch {
    res.writeHead(400, { "Content-Type": "text/plain; charset=utf-8" });
    res.end("Bad request");
    return;
  }

  if (pathname === "/") pathname = "/index.html";
  const filePath = path.resolve(ROOT, `.${pathname}`);
  if (filePath !== ROOT && !filePath.startsWith(`${ROOT}${path.sep}`)) {
    res.writeHead(403, { "Content-Type": "text/plain; charset=utf-8" });
    res.end("Forbidden");
    return;
  }

  fs.stat(filePath, (err, stat) => {
    if (err || !stat.isFile()) {
      res.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" });
      res.end("Not found");
      return;
    }
    const ext = path.extname(filePath).toLowerCase();
    res.writeHead(200, {
      "Content-Type": MIME[ext] || "application/octet-stream",
      "Content-Length": stat.size,
      "Cache-Control": "no-store",
      "X-Content-Type-Options": "nosniff"
    });
    fs.createReadStream(filePath).pipe(res);
  });
});

server.on("error", (error) => {
  if (error.code === "EADDRINUSE") {
    console.error(`\n端口 ${PORT} 已被占用。可以先关闭占用它的程序，或换一个端口：`);
    console.error(`  set PORT=8080 && node server.mjs\n`);
  } else {
    console.error(error);
  }
  process.exitCode = 1;
});

server.listen(PORT, "0.0.0.0", () => {
  const addresses = lanAddresses();
  console.log("");
  console.log("  Q弹消消乐 · 黑白手绘版");
  console.log("  ---------------------------------");
  console.log("  电脑本机：");
  console.log(`    http://localhost:${PORT}/`);
  if (addresses.length) {
    console.log("");
    console.log("  手机（与电脑连同一个 Wi-Fi）：");
    for (const ip of addresses) console.log(`    http://${ip}:${PORT}/`);
  } else {
    console.log("");
    console.log("  未找到局域网 IPv4 地址，请确认电脑已连 Wi-Fi。");
  }
  console.log("");
  console.log("  手机打不开时，请在 Windows 防火墙弹窗里允许 Node.js。");
  console.log("  按 Ctrl+C 停止服务器。");
  console.log("");
});
