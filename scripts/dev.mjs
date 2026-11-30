import { spawn, spawnSync } from "node:child_process";
import { existsSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, "..");
const clientDir = path.join(rootDir, "client");
const serverDir = path.join(rootDir, "server");
const isWin = process.platform === "win32";

if (!existsSync(path.join(clientDir, "node_modules"))) {
  console.log("📦 پوشه client/node_modules یافت نشد؛ در حال اجرای خودکار نصب اولیه...");
  const setupRes = spawnSync(process.execPath, [path.join(__dirname, "setup.mjs")], {
    cwd: rootDir,
    stdio: "inherit",
  });
  if (setupRes.status !== 0) {
    process.exit(setupRes.status || 1);
  }
}

function prefixStream(stream, label, colorCode, target) {
  let buffer = "";
  stream.on("data", (chunk) => {
    buffer += chunk.toString();
    const lines = buffer.split(/\r?\n/);
    buffer = lines.pop() ?? "";
    for (const line of lines) {
      target.write(`\x1b[${colorCode}m[${label}]\x1b[0m ${line}\n`);
    }
  });
  stream.on("end", () => {
    if (buffer.length > 0) {
      target.write(`\x1b[${colorCode}m[${label}]\x1b[0m ${buffer}\n`);
    }
  });
}

console.log("🚀 در حال اجرای هم‌زمان سرور FastAPI (پورت 3001) و کلاینت React/Vite (پورت 5173)...\n");

const serverProc = spawn(process.execPath, ["run.mjs"], {
  cwd: serverDir,
  stdio: ["ignore", "pipe", "pipe"],
  env: { ...process.env, PYTHONUNBUFFERED: "1" },
});

const clientProc = spawn("npm", ["run", "dev"], {
  cwd: clientDir,
  stdio: ["ignore", "pipe", "pipe"],
  shell: isWin,
  env: { ...process.env, FORCE_COLOR: "1" },
});

prefixStream(serverProc.stdout, "server", "36", process.stdout);
prefixStream(serverProc.stderr, "server", "36", process.stderr);
prefixStream(clientProc.stdout, "client", "35", process.stdout);
prefixStream(clientProc.stderr, "client", "35", process.stderr);

let shuttingDown = false;

function shutdown(exitCode = 0) {
  if (shuttingDown) return;
  shuttingDown = true;

  for (const proc of [serverProc, clientProc]) {
    if (proc && !proc.killed) {
      try {
        proc.kill("SIGTERM");
      } catch {
        // ignore
      }
    }
  }

  setTimeout(() => {
    process.exit(exitCode);
  }, 300);
}

process.on("SIGINT", () => shutdown(0));
process.on("SIGTERM", () => shutdown(0));

serverProc.on("exit", (code) => {
  if (!shuttingDown && code && code !== 0) {
    console.error(`\n❌ سرور بک‌اند با کد ${code} متوقف شد.`);
    shutdown(code);
  }
});

clientProc.on("exit", (code) => {
  if (!shuttingDown && code && code !== 0) {
    console.error(`\n❌ سرور فرانت‌اند با کد ${code} متوقف شد.`);
    shutdown(code);
  }
});
