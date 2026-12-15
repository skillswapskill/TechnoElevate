import { spawnSync } from "node:child_process";
import { cpSync, mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const clientDir = dirname(dirname(fileURLToPath(import.meta.url)));
const win = process.platform === "win32";

function check(result) {
  if (result.status !== 0) process.exit(result.status ?? 1);
}

function nextBuild(cwd) {
  const next = join(cwd, "node_modules", "next", "dist", "bin", "next");
  check(spawnSync(process.execPath, [next, "build"], { cwd, stdio: "inherit" }));
}

function npmInstall(cwd) {
  check(
    win
      ? spawnSync("cmd", ["/c", "npm", "install"], { cwd, stdio: "inherit" })
      : spawnSync("npm", ["install"], { cwd, stdio: "inherit" }),
  );
}

// OneDrive sync races freshly-written .next output; build in temp and copy back.
if (!/onedrive/i.test(clientDir)) {
  nextBuild(clientDir);
} else {
  const work = mkdtempSync(join(tmpdir(), "technoelevate-build-"));
  const target = join(work, "client");
  try {
    cpSync(clientDir, target, {
      recursive: true,
      filter: (src) => !/[\\/](node_modules|\.next)([\\/]|$)/.test(src),
    });
    npmInstall(target);
    nextBuild(target);
    rmSync(join(clientDir, ".next"), { recursive: true, force: true });
    cpSync(join(target, ".next"), join(clientDir, ".next"), { recursive: true });
  } finally {
    rmSync(work, { recursive: true, force: true });
  }
}
