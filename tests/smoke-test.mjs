import assert from "node:assert/strict";
import { createReadStream, existsSync } from "node:fs";
import { createServer } from "node:http";
import { dirname, extname, join, normalize } from "node:path";
import { fileURLToPath } from "node:url";
import { chromium } from "playwright";

const root = normalize(join(dirname(fileURLToPath(import.meta.url)), ".."));
const port = 4176;
const mimeTypes = { ".css": "text/css", ".html": "text/html", ".js": "text/javascript", ".png": "image/png" };
const server = createServer((request, response) => {
  const requestPath = request.url === "/" ? "/index.html" : request.url.split("?")[0];
  const filePath = normalize(join(root, requestPath));
  if (!filePath.startsWith(root) || !existsSync(filePath)) return response.writeHead(404).end("Not found");
  response.writeHead(200, { "Content-Type": mimeTypes[extname(filePath)] || "application/octet-stream" });
  createReadStream(filePath).pipe(response);
});

await new Promise((resolve) => server.listen(port, "127.0.0.1", resolve));
const browser = await chromium.launch({ headless: true });

try {
  const page = await browser.newPage({ viewport: { width: 1200, height: 900 } });
  await page.goto(`http://127.0.0.1:${port}`);
  assert.equal(await page.locator(".queue-card").count(), 6);

  await page.getByRole("button", { name: "Shortest wait" }).click();
  await page.getByLabel("Search queues").fill("Pharmacy");
  assert.equal(await page.locator(".queue-card").count(), 1);

  await page.getByRole("button", { name: "View Pharmacy queue" }).click();
  await page.getByRole("button", { name: "Join this queue" }).click();
  await page.getByRole("heading", { name: "Pharmacy" }).waitFor();
  await page.getByRole("button", { name: "Leave queue" }).click();
  await page.getByRole("heading", { name: "Queue left" }).waitFor();
} finally {
  await browser.close();
  await new Promise((resolve) => server.close(resolve));
}
