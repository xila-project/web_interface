/**
 * Installs the package from the last commit into a Vite and an Astro project,
 * as another repository does, and builds them. Each project is a copy
 * outside this repository, so it cannot find the packages of this repository.
 * They are one after the other, because an installation needs up to 300 MB.
 * One of them runs no installation script, as most repositories of Xila.
 *
 *     node tests/installation/run.ts [commit]
 */
import { execFileSync } from "node:child_process";
import {
  cpSync,
  mkdtempSync,
  readFileSync,
  rmSync,
  writeFileSync,
} from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";

const ROOT = path.resolve(import.meta.dirname, "../..");
const PROJECTS = {
  astro: ["astro", "@astrojs/react"],
  vite: ["vite"],
} as const;
const PACKAGES = [
  "react",
  "react-dom",
  "@types/react",
  "@types/react-dom",
  "typescript",
];
const BUILD = {
  astro: [
    ["astro", "sync"],
    ["tsc", "--noEmit"],
    ["astro", "build"],
  ],
  vite: [
    ["tsc", "--noEmit"],
    ["vite", "build"],
  ],
} as const;

const commit = execFileSync("git", ["rev-parse", process.argv[2] ?? "HEAD"], {
  cwd: ROOT,
  encoding: "utf8",
}).trim();
const { devDependencies: versions } = JSON.parse(
  readFileSync(path.join(ROOT, "package.json"), "utf8"),
) as { devDependencies: Record<string, string> };

function install(project: keyof typeof PROJECTS, ignoreScripts: boolean) {
  const name = `${project} ${ignoreScripts ? "without" : "with"} scripts`;
  const directory = mkdtempSync(path.join(tmpdir(), "xila-web-interface-"));
  cpSync(path.join(ROOT, "tests/projects", project), directory, {
    recursive: true,
    filter: (file) => !/[/\\](node_modules|dist|\.astro)$/.test(file),
  });
  writeFileSync(
    path.join(directory, "package.json"),
    JSON.stringify({
      private: true,
      type: "module",
      dependencies: {
        "xila-web-interface": `git+file://${ROOT}#${commit}`,
        ...Object.fromEntries(
          [...PACKAGES, ...PROJECTS[project]].map((name) => [
            name,
            versions[name],
          ]),
        ),
      },
    }),
  );
  const run = (program: string, ...parameters: string[]) => {
    execFileSync(program, parameters, { cwd: directory, stdio: "pipe" });
  };
  const start = performance.now();
  run(
    "npm",
    "install",
    `--ignore-scripts=${ignoreScripts}`,
    "--no-audit",
    "--no-fund",
  );
  const seconds = (performance.now() - start) / 1000;
  for (const command of BUILD[project]) run("npx", "--no-install", ...command);
  rmSync(directory, { recursive: true });
  console.log(`${name}: installed in ${seconds.toFixed(1)} s, and built`);
}

install("vite", true);
install("astro", false);
