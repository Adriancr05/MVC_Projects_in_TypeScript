/**
 * University of La Laguna
 * Higher School of Engineering and Technology
 * Degree in Computer Engineering
 * Interactive Application Programming
 *
 * @author Adrián Castro Rodríguez
 * @since Apr 7 2026
 * @desc Builds every app and assembles the GitHub Pages site in ./_site.
 *
 * For each app folder ("<n> - <Name>") it installs dependencies, runs the linter,
 * the unit tests, TypeDoc and the Vite build, then copies the app's dist/ folder
 * to ./_site/<package name>/. The root index page is copied to ./_site/.
 *
 * Usage:
 *   node scripts/build-site.mjs        # local build (npm install only where node_modules is missing)
 *   node scripts/build-site.mjs --ci   # clean install of every app with npm ci
 */

import fs from 'node:fs';
import path from 'node:path';
import { execSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const out = path.join(root, '_site');
const ci = process.argv.includes('--ci');

/**
 * Runs a shell command inside a folder, streaming its output.
 * @param {string} command - Command to run.
 * @param {string} cwd - Working directory.
 */
function run(command, cwd) {
  console.log(`\n$ ${command}   (${path.relative(root, cwd) || '.'})`);
  execSync(command, { cwd, stdio: 'inherit' });
}

const apps = fs.readdirSync(root, { withFileTypes: true })
  .filter((entry) => entry.isDirectory() && /^\d+ - /.test(entry.name))
  .map((entry) => entry.name)
  .sort((a, b) => parseInt(a, 10) - parseInt(b, 10));

fs.rmSync(out, { recursive: true, force: true });
fs.mkdirSync(out);
for (const file of ['index.html', 'index.css']) fs.copyFileSync(path.join(root, file), path.join(out, file));

for (const app of apps) {
  const dir = path.join(root, app);
  const { name: slug } = JSON.parse(fs.readFileSync(path.join(dir, 'package.json'), 'utf8'));
  console.log(`\n━━━ ${app} → /${slug}/ ━━━`);
  if (ci) run('npm ci', dir);
  else if (!fs.existsSync(path.join(dir, 'node_modules'))) run('npm install', dir);
  run('npm run lint', dir);
  run('npm test', dir);
  run('npm run docs', dir);
  run('npm run build', dir);
  fs.cpSync(path.join(dir, 'dist'), path.join(out, slug), { recursive: true });
}

fs.writeFileSync(path.join(out, '.nojekyll'), '');
console.log(`\nSite ready in ${path.relative(root, out)}/ (${apps.length} apps).`);
