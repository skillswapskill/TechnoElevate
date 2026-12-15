import { spawn, spawnSync } from "node:child_process";
import { cpSync, existsSync, mkdirSync, rmSync, watch } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const clientDir = dirname(dirname(fileURLToPath(import.meta.url)));
const win = process.platform === "win32";

// OneDrive sync deletes/replaces files under .next while `next dev` is
// running (pages start returning 404 / "missing required error components").
// Next dev assumes its build output lives in <project>/.next, so the fix that
// holds up is the same one build.mjs uses: run dev from a temp copy and sync
// source edits into it. Edit files in the real client/ folder as usual.
if (!/onedrive/i.test(clientDir)) {
  const nextBin = join(clientDir, "node_modules", "next", "dist", "bin", "next");
  const child = spawn(process.execPath, [nextBin, "dev", ...process.argv.slice(2)], {
    cwd: clientDir,
    stdio: "inherit",
    env: process.env,
  });
  for (const signal of ["SIGINT", "SIGTERM"]) process.on(signal, () => child.kill(signal));
  child.on("close", (code, signal) => (signal ? process.kill(process.pid, signal) : process.exit(code ?? 0)));
} else {
  const target = join(tmpdir(), "technoelevate-dev-client");
  mkdirSync(target, { recursive: true });

  const copyAll = () =>
    cpSync(clientDir, target, {
      recursive: true,
      filter: (src) => !/[\\/](node_modules|\.next)([\\/]|$)/.test(src),
    });
  copyAll();

  if (!existsSync(join(target, "node_modules", "next"))) {
    console.log("[dev] First run: installing dependencies in the temp dev copy (one-time)…");
    const result = win
      ? spawnSync("cmd", ["/c", "npm", "install"], { cwd: target, stdio: "inherit" })
      : spawnSync("npm", ["install"], { cwd: target, stdio: "inherit" });
    if (result.status !== 0) process.exit(result.status ?? 1);
  }

  const copyOne = (relativePath) => {
    const from = join(clientDir, relativePath);
    const to = join(target, relativePath);
    try {
      if (existsSync(from)) cpSync(from, to, { recursive: true });
      else rmSync(to, { recursive: true, force: true });
    } catch {
      // Transient sync/copy races are fine; the next change re-syncs.
    }
  };
  for (const dir of ["src", "public"]) {
    watch(join(clientDir, dir), { recursive: true }, (_event, filename) => {
      if (filename) copyOne(join(dir, filename.toString()));
    });
  }
  for (const file of ["next.config.mjs", "package.json", "jsconfig.json", ".env.local"]) {
    watch(join(clientDir, file), () => copyOne(file));
  }

  console.log(`[dev] Running from temp copy: ${target}`);
  console.log("[dev] Edits in client/ sync to it automatically. Ctrl+C to stop.");

  const nextBin = join(target, "node_modules", "next", "dist", "bin", "next");
  const child = spawn(process.execPath, [nextBin, "dev", ...process.argv.slice(2)], {
    cwd: target,
    stdio: "inherit",
    env: process.env,
  });
  for (const signal of ["SIGINT", "SIGTERM"]) process.on(signal, () => child.kill(signal));
  child.on("close", (code, signal) => (signal ? process.kill(process.pid, signal) : process.exit(code ?? 0)));
}
