import { readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { createElement } from "react";
import { renderToString } from "react-dom/server";
import { createServer } from "vite";

const vite = await createServer({
  configFile: path.resolve("vite.config.ts"),
  server: { middlewareMode: true },
  appType: "custom",
  optimizeDeps: { noDiscovery: true, include: [] },
});

try {
  const { default: App } = await vite.ssrLoadModule("/src/app/App.tsx");
  const markup = renderToString(createElement(App));
  const outputPath = path.resolve("dist/index.html");
  const html = await readFile(outputPath, "utf8");
  const root = '<div id="root"></div>';

  if (!html.includes(root)) {
    throw new Error("Could not find the application root in dist/index.html.");
  }

  await writeFile(outputPath, html.replace(root, `<div id="root">${markup}</div>`));
} finally {
  await vite.close();
}
