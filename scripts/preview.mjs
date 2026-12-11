import { spawn } from "node:child_process";
import { existsSync } from "node:fs";
import { resolve } from "node:path";

const privateDir = resolve(process.env.TAYSSA_PRIVATE_DIR ?? "../../work/private-media");
if (!existsSync(resolve(privateDir, "antes-1.webp"))) {
  console.error("Acervo privado ausente. Consulte README.md para preparar as imagens locais.");
  process.exit(1);
}

const production = process.argv.includes("--production");
const parameters = process.argv.slice(2).filter((parameter) => parameter !== "--production");
const server = spawn(process.execPath,
  ["node_modules/next/dist/bin/next", production ? "start" : "dev", "--hostname", "127.0.0.1", ...parameters],
  { stdio: "inherit", env: { ...process.env, TAYSSA_PRIVATE_PREVIEW: "1", TAYSSA_PRIVATE_DIR: privateDir } });
server.on("exit", (code) => { process.exitCode = code ?? 1; });
server.on("error", (error) => { console.error(error.message); process.exitCode = 1; });
