const fs = require("fs");
const http = require("http");
const path = require("path");
const { spawn } = require("child_process");

const frontendRoot = process.cwd();
const repoRoot = path.resolve(frontendRoot, "..", "..");
const backendRoot = path.join(repoRoot, "intenship_p", "invoice-management-backend");
const backendPublicRoot = path.join(backendRoot, "public");
const viteBin = path.join(frontendRoot, "node_modules", "vite", "bin", "vite.js");
const serverScript = path.join(
  backendRoot,
  "vendor",
  "laravel",
  "framework",
  "src",
  "Illuminate",
  "Foundation",
  "resources",
  "server.php",
);

const backendHost = "127.0.0.1";
const backendPort = 8020;
const frontendHost = "127.0.0.1";
const frontendPort = 5173;

function request(url, options = {}) {
  return new Promise((resolve, reject) => {
    const req = http.request(url, options, (res) => {
      res.resume();
      resolve(res.statusCode || 0);
    });

    req.on("error", reject);
    req.setTimeout(1500, () => {
      req.destroy(new Error("Request timed out"));
    });

    if (options.body) {
      req.write(options.body);
    }

    req.end();
  });
}

async function isBackendRunning() {
  try {
    const body = JSON.stringify({});
    const statusCode = await request(`http://${backendHost}:${backendPort}/api/login`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Content-Length": Buffer.byteLength(body),
      },
      body,
    });
    return statusCode > 0;
  } catch {
    return false;
  }
}

function resolvePhpBinary() {
  const bundledPhp = path.join(repoRoot, "tools", "php82", "php.exe");
  if (fs.existsSync(bundledPhp)) {
    return bundledPhp;
  }

  return process.platform === "win32" ? "php.exe" : "php";
}

async function waitForBackend(timeoutMs = 15000) {
  const startedAt = Date.now();

  while (Date.now() - startedAt < timeoutMs) {
    if (await isBackendRunning()) {
      return true;
    }

    await new Promise((resolve) => setTimeout(resolve, 750));
  }

  return false;
}

async function main() {
  let backendProcess = null;

  if (!(await isBackendRunning())) {
    const phpBinary = resolvePhpBinary();

    if (!fs.existsSync(serverScript)) {
      throw new Error(`Laravel server bootstrap not found: ${serverScript}`);
    }

    console.log(`Starting backend on http://${backendHost}:${backendPort}`);

    backendProcess = spawn(
      phpBinary,
      ["-S", `${backendHost}:${backendPort}`, serverScript],
      {
        cwd: backendPublicRoot,
        stdio: "inherit",
      },
    );

    const backendReady = await waitForBackend();
    if (!backendReady) {
      throw new Error(
        `Backend did not become reachable at http://${backendHost}:${backendPort}`,
      );
    }
  } else {
    console.log(`Backend already running on http://${backendHost}:${backendPort}`);
  }

  const frontendProcess = spawn(
    process.execPath,
    [viteBin, "--host", frontendHost, "--port", String(frontendPort)],
    {
      cwd: frontendRoot,
      stdio: "inherit",
    },
  );

  const shutdown = () => {
    if (backendProcess && !backendProcess.killed) {
      backendProcess.kill();
    }

    if (!frontendProcess.killed) {
      frontendProcess.kill();
    }
  };

  process.on("SIGINT", shutdown);
  process.on("SIGTERM", shutdown);
  frontendProcess.on("exit", (code) => {
    shutdown();
    process.exit(code ?? 0);
  });
}

main().catch((error) => {
  console.error(error.message);
  process.exit(1);
});
