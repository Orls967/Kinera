// Finds files in public/ that nothing in the app refers to.
// It reads the source: string literals, template literals (a placeholder matches any text
// inside one path segment) and listAssets()/listAssetTree() calls (the whole folder counts).
import { readFileSync, readdirSync } from 'node:fs';
import { dirname, extname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import ts from 'typescript';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');

const walk = (dir) =>
  readdirSync(dir, { withFileTypes: true }).flatMap((e) =>
    e.isDirectory() ? walk(join(dir, e.name)) : [join(dir, e.name)],
  );
const escape = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

/** Text of an expression as a pattern: known constants are filled in, the rest is a wildcard. */
function pattern(node, consts) {
  if (ts.isStringLiteralLike(node)) return escape(node.text);
  if (ts.isAsExpression(node) || ts.isParenthesizedExpression(node)) return pattern(node.expression, consts);
  if (ts.isIdentifier(node)) return consts.get(node.text) ?? '[^/]*';
  if (ts.isTemplateExpression(node))
    return escape(node.head.text) + node.templateSpans.map((s) => pattern(s.expression, consts) + escape(s.literal.text)).join('');
  if (ts.isBinaryExpression(node) && node.operatorToken.kind === ts.SyntaxKind.PlusToken)
    return pattern(node.left, consts) + pattern(node.right, consts);
  return '[^/]*';
}

function scan(file) {
  const src = ts.createSourceFile(file, readFileSync(file, 'utf8'), ts.ScriptTarget.Latest, true, file.endsWith('x') ? ts.ScriptKind.TSX : ts.ScriptKind.TS);
  const consts = new Map();
  const found = [];
  const collect = (n) => {
    if (ts.isVariableDeclaration(n) && ts.isIdentifier(n.name) && n.initializer) {
      const init = ts.isAsExpression(n.initializer) ? n.initializer.expression : n.initializer;
      if (ts.isStringLiteralLike(init) || ts.isTemplateExpression(init)) consts.set(n.name.text, pattern(init, consts));
    }
    ts.forEachChild(n, collect);
  };
  const visit = (n) => {
    if (ts.isImportDeclaration(n)) return;
    if (ts.isCallExpression(n) && /^(listAssets|listAssetTree|packNames)$/.test(n.expression.getText(src)) && n.arguments[0]) {
      const ext = n.arguments[1] && ts.isStringLiteralLike(n.arguments[1]) ? escape(n.arguments[1].text) : '';
      const deep = n.expression.getText(src) !== 'listAssets';
      found.push(`${pattern(n.arguments[0], consts)}/${deep ? '.*' : '[^/]*'}${ext}`);
    }
    if (ts.isStringLiteralLike(n) || ts.isTemplateExpression(n)) found.push(pattern(n, consts));
    ts.forEachChild(n, visit);
  };
  collect(src);
  visit(src);
  return found;
}

/**
 * Names under which the 3D code and its catalogs know a file: a model without its detail level,
 * a texture set by its folder, a vertex shader by its fragment shader, an icon or a sound by its name.
 */
function aliases(file) {
  const model = /^assets\/models\/(?:lod\d\/)?(?:components\/)?(.+?)(?:\.(?:high|med|low))?\.glb$/.exec(file);
  if (model) return [model[1], `${model[1]}.glb`, model[1].slice(model[1].indexOf('/') + 1), `${model[1].split('/').pop()}`];
  const texture = /^assets\/textures\/(pbr[a-z-]*|surfaces)\/([^/]+)\//.exec(file);
  if (texture) return [`${texture[1]}/${texture[2]}`, texture[2], texture[2].replace(/^surface-/, '')];
  const icon = /^assets\/ui\/icons\/(.+)\.svg$/.exec(file);
  if (icon) return [icon[1]];
  const sound = /^assets\/audio\/.+\/([^/]+)\.\w+$/.exec(file);
  if (sound) return [sound[1]];
  return file.endsWith('.vert') ? [file.replace(/vert$/, 'frag')] : [];
}

/** Files that the browser or a crawler asks for by name, without app code. */
const BY_NAME = [/^404\.html$/, /^robots\.txt$/, /^sitemap\.xml$/, /^\.nojekyll$/];

export function unusedAssets() {
  const inventory = JSON.parse(readFileSync(join(ROOT, 'src/assets/inventory.json'), 'utf8'));
  const files = Object.entries(inventory).flatMap(([dir, names]) => names.map((n) => (dir ? `${dir}/${n}` : n)));
  const patterns = new Set();
  for (const file of walk(join(ROOT, 'src'))) {
    if (/\.test\.tsx?$/.test(file) || file.includes('wasm-pkg')) continue;
    if (/\.tsx?$/.test(file)) scan(file).forEach((p) => patterns.add(p));
    if (/\.css$/.test(file))
      for (const m of readFileSync(file, 'utf8').matchAll(/url\(['"]?([^'")]+)/g)) patterns.add(escape(m[1]));
  }
  for (const file of ['index.html', 'vite.config.ts'].map((f) => join(ROOT, f)))
    for (const m of readFileSync(file, 'utf8').matchAll(/['"`]([^'"`\s]+\.[a-z0-9]+)['"`]/g)) patterns.add(escape(m[1]));
  scan(join(ROOT, 'vite.config.ts')).forEach((p) => patterns.add(p));
  // Link previews need the full address of the site.
  for (const m of readFileSync(join(ROOT, 'index.html'), 'utf8').matchAll(/https:\/\/[^/"]+\/Kinera\/([^"]+\.[a-z]+)"/g)) patterns.add(escape(m[1]));
  // Exams name the chart that belongs to them.
  for (const f of files.filter((x) => /quizzes-ext\/.+\.json$/.test(x)))
    patterns.add(escape(JSON.parse(readFileSync(join(ROOT, 'public', f), 'utf8')).stimulusAsset));
  // Models and stylesheets name their own companions.
  for (const f of files.filter((x) => ['.gltf', '.webmanifest', '.css'].includes(extname(x))))
    for (const m of readFileSync(join(ROOT, 'public', f), 'utf8').matchAll(/["'(]([^"'()\s]+\.[a-z0-9]{2,5})["')]/g))
      patterns.add(escape(m[1].startsWith('.') ? join(dirname(f), m[1]) : m[1]));

  for (const text of JSON.stringify(JSON.parse(readFileSync(join(ROOT, 'src/assets/componentMap.json'), 'utf8'))).matchAll(/"([^"]+)"/g))
    patterns.add(escape(text[1]));

  const wild = /\[\^\/\]\*|\.\*/g;
  const clean = [...patterns].map((p) => p.replace(/^(\\\.|%BASE_URL%|\/|\[\^\/\]\*(?=\/?assets\/))+/, ''));
  const exact = new Set(clean.filter((p) => !p.match(wild)).map((p) => p.replace(/\\/g, '')));
  // A pattern has to name a folder; a wildcard alone would match everything.
  const loose = clean.filter((p) => p.match(wild) && /^[a-z]/.test(p) && p.replace(wild, '').length > 4 && p.includes('/')).map((p) => new RegExp(`^${p}$`));
  const known = (name) => exact.has(name) || loose.some((r) => r.test(name));
  return files.filter((f) => !known(f) && !BY_NAME.some((r) => r.test(f)) && !aliases(f).some(known));
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const unused = unusedAssets();
  if (process.argv.includes('--list')) console.log(unused.join('\n'));
  const dirs = new Map();
  for (const f of unused) dirs.set(dirname(f), (dirs.get(dirname(f)) ?? 0) + 1);
  if (!process.argv.includes('--list')) for (const [d, n] of dirs) console.log(String(n).padStart(4), d);
  console.error(`${unused.length} files without a reference`);
}
