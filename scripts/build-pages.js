// Builds the app for GitHub Pages, where it is served from /<repository name>/.
const { execSync } = require("child_process");
const fs = require("fs");

const BASE_PATH = "/Twiggy";

fs.rmSync("dist", { recursive: true, force: true });
execSync(
  `parcel build index.html --public-url ${BASE_PATH}/ --no-cache --no-source-maps`,
  { stdio: "inherit", env: { ...process.env, BASE_PATH } }
);

// GitHub Pages serves 404.html for unknown paths. Making it a copy of the app
// lets links such as /Twiggy/cart work when opened or refreshed.
fs.copyFileSync("dist/index.html", "dist/404.html");
fs.writeFileSync("dist/.nojekyll", "");

// Shows which commit is live, at /Twiggy/version.txt.
fs.writeFileSync("dist/version.txt", execSync("git rev-parse HEAD"));
