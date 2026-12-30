/**
 * Makes dist/, the part of the package that needs a build. The result is in
 * Git: a project that installs one commit runs no script (decision record 0002).
 */
import { execFileSync } from "node:child_process";
import { rmSync } from "node:fs";

const run = (...command: [string, ...string[]]) =>
  execFileSync("npx", ["--no-install", ...command], { stdio: "inherit" });

// A component that is not in src/ any more must not stay in the package.
rmSync("dist", { recursive: true, force: true });
run("tsc", "--project", "tsconfig.package.json");
run(
  "tailwindcss",
  "--input",
  "src/styles/style.css",
  "--output",
  "dist/style.css",
);
