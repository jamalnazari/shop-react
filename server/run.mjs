import { spawn, spawnSync } from "node:child_process";
import { existsSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, "..");
const isWin = process.platform === "win32";

function getVenvPython(baseDir) {
  return isWin
    ? path.join(baseDir, ".venv", "Scripts", "python.exe")
    : path.join(baseDir, ".venv", "bin", "python");
}

function canImportFastApi(cmd, prefixArgs = []) {
  const res = spawnSync(cmd, [...prefixArgs, "-c", "import fastapi, uvicorn"], {
    cwd: __dirname,
    stdio: "ignore",
  });
  return res.status === 0;
}

function findSystemPython() {
  const candidates = isWin
    ? [
        { cmd: "python", args: [] },
        { cmd: "py", args: ["-3"] },
        { cmd: "python3", args: [] },
      ]
    : [
        { cmd: "python3", args: [] },
        { cmd: "python", args: [] },
      ];

  for (const candidate of candidates) {
    const res = spawnSync(candidate.cmd, [...candidate.args, "--version"], {
      stdio: "ignore",
    });
    if (res.status === 0) {
      return candidate;
    }
  }
  return null;
}

function ensureBackendEnv() {
  const serverVenvPython = getVenvPython(__dirname);
  if (existsSync(serverVenvPython) && canImportFastApi(serverVenvPython)) {
    return { cmd: serverVenvPython, args: [] };
  }

  const rootVenvPython = getVenvPython(rootDir);
  if (existsSync(rootVenvPython) && canImportFastApi(rootVenvPython)) {
    return { cmd: rootVenvPython, args: [] };
  }

  const sysPy = findSystemPython();
  if (!sysPy) {
    console.error(
      "\n❌ پایتون (Python 3.9+) روی سیستم پیدا نشد. لطفاً ابتدا Python را از https://www.python.org نصب کنید.\n"
    );
    process.exit(1);
  }

  if (canImportFastApi(sysPy.cmd, sysPy.args)) {
    return sysPy;
  }

  console.log("📦 در حال ساخت محیط مجازی پایتون (server/.venv) و نصب پکیج‌های FastAPI...");
  if (!existsSync(serverVenvPython)) {
    const venvRes = spawnSync(sysPy.cmd, [...sysPy.args, "-m", "venv", ".venv"], {
      cwd: __dirname,
      stdio: "inherit",
    });
    if (venvRes.status !== 0) {
      console.error("❌ ساخت محیط مجازی پایتون (.venv) ناموفق بود.");
      process.exit(venvRes.status || 1);
    }
  }

  const pipRes = spawnSync(
    serverVenvPython,
    ["-m", "pip", "install", "-r", "requirements.txt"],
    {
      cwd: __dirname,
      stdio: "inherit",
    }
  );
  if (pipRes.status !== 0) {
    console.error("❌ نصب وابستگی‌های پایتون (requirements.txt) ناموفق بود.");
    process.exit(pipRes.status || 1);
  }

  return { cmd: serverVenvPython, args: [] };
}

const py = ensureBackendEnv();
const host = process.env.HOST || "0.0.0.0";
const port = process.env.PORT || "3001";
const extraArgs = process.argv.slice(2);
const reloadFlag = extraArgs.includes("--no-reload") ? [] : ["--reload"];

const uvicornArgs = [
  ...py.args,
  "-m",
  "uvicorn",
  "main:app",
  "--host",
  host,
  "--port",
  String(port),
  ...reloadFlag,
];

const child = spawn(py.cmd, uvicornArgs, {
  cwd: __dirname,
  stdio: "inherit",
});

for (const sig of ["SIGINT", "SIGTERM"]) {
  process.on(sig, () => {
    if (!child.killed) {
      child.kill(sig);
    }
  });
}

child.on("exit", (code) => {
  process.exit(code ?? 0);
});
