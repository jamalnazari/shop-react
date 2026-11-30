import { spawnSync } from "node:child_process";
import { copyFileSync, existsSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, "..");
const clientDir = path.join(rootDir, "client");
const serverDir = path.join(rootDir, "server");
const isWin = process.platform === "win32";

function runStep(title, cmd, args, cwd, useShell = false) {
  console.log(`\n🔹 ${title}...`);
  const res = spawnSync(cmd, args, {
    cwd,
    stdio: "inherit",
    shell: useShell,
  });
  if (res.status !== 0) {
    console.error(`\n❌ خطا در مرحله: ${title}`);
    process.exit(res.status || 1);
  }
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

console.log("================================================");
console.log("🚀 آماده‌سازی کامل پروژه فروشگاه ری‌اکت + FastAPI");
console.log("================================================");

// ۱. نصب پکیج‌های فرانت‌اند
runStep("نصب وابستگی‌های فرانت‌اند (client)", "npm", ["install"], clientDir, isWin);

// ۲. ساخت فایل‌های .env در صورت نبودن
const clientEnv = path.join(clientDir, ".env");
const clientEnvExample = path.join(clientDir, ".env.example");
if (!existsSync(clientEnv) && existsSync(clientEnvExample)) {
  copyFileSync(clientEnvExample, clientEnv);
  console.log("✅ فایل client/.env از روی نمونه ساخته شد.");
}

const serverEnv = path.join(serverDir, ".env");
const serverEnvExample = path.join(serverDir, ".env.example");
if (!existsSync(serverEnv) && existsSync(serverEnvExample)) {
  copyFileSync(serverEnvExample, serverEnv);
  console.log("✅ فایل server/.env از روی نمونه ساخته شد.");
}

// ۳. ساخت محیط مجازی پایتون و نصب FastAPI
const sysPy = findSystemPython();
if (!sysPy) {
  console.error(
    "\n❌ پایتون (Python 3.9+) روی سیستم شما یافت نشد!\nلطفاً Python را از https://www.python.org/downloads نصب کنید (در ویندوز تیک Add Python to PATH را بزنید) و دوباره `npm run setup` را اجرا نمایید.\n"
  );
  process.exit(1);
}

const venvPython = isWin
  ? path.join(serverDir, ".venv", "Scripts", "python.exe")
  : path.join(serverDir, ".venv", "bin", "python");

if (!existsSync(venvPython)) {
  runStep(
    "ساخت محیط مجازی پایتون (server/.venv)",
    sysPy.cmd,
    [...sysPy.args, "-m", "venv", ".venv"],
    serverDir
  );
}

runStep(
  "نصب پکیج‌های بک‌اند FastAPI (server/requirements.txt)",
  venvPython,
  ["-m", "pip", "install", "-r", "requirements.txt"],
  serverDir
);

console.log("\n================================================");
console.log("✅ نصب و آماده‌سازی با موفقیت انجام شد!");
console.log("▶️ برای اجرای هم‌زمان فرانت‌اند و بک‌اند دستور زیر را بزنید:");
console.log("   npm run dev");
console.log("\n🌐 آدرس فروشگاه:  http://localhost:5173/shop-react/");
console.log("📘 مستندات API:   http://localhost:3001/docs");
console.log("================================================\n");
