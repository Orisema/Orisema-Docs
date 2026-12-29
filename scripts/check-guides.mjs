import assert from 'node:assert/strict';
import { readFile, writeFile } from 'node:fs/promises';
import { join } from 'node:path';

// Match the Beta 2 quick start without executing examples from a pull request.
// https://github.com/Orisema/Orisema-Infrastructure/blob/v0.1.0-beta.2/docs/QUICKSTART.md
const journal = '/tmp/orisema-quickstart-operations';
const expectedCommands = [
  'orisema version',
  'orisema validate examples/nginx.yaml',
  'orisema plan examples/nginx.yaml',
  `orisema operation init --journal ${journal}`,
  `orisema deploy --journal ${journal} examples/nginx.yaml`,
  'orisema status examples/nginx.yaml',
  'orisema plan examples/nginx.yaml',
  'orisema logs examples/nginx.yaml web',
];

async function checkQuickstart(lang) {
  const path = join('docs', lang, 'infrastructure', 'quickstart.md');
  const markdown = await readFile(path, 'utf8');
  const commands = [...markdown.matchAll(/^```sh\r?\n([\s\S]*?)^```\r?$/gm)]
    .flatMap(block => block[1].split('\n'))
    .map(line => line.trim())
    .filter(line => /^orisema\b/.test(line));
  assert.deepEqual(commands, expectedCommands, path + ': unexpected Beta 2 CLI sequence');
}

// Rspress can map infrastructure.md and infrastructure/index.md to the same
// route. Check rendered content, not just the presence of the source files.
for (const [prefix, lang] of [['', 'pt-BR'], ['/en', 'en'], ['/es', 'es']]) {
  await checkQuickstart(lang);
  const dir = join('doc_build', prefix);
  const read = page => readFile(join(dir, page + '.html'), 'utf8');
  const home = await read('index');
  const project = await read('infrastructure');
  const install = await read('infrastructure/installation');
  const release = project.match(/\/releases\/tag\/(v[\w.-]+)/)?.[1];
  assert.ok(release, lang + ' missing Infrastructure release');
  assert.ok(install.includes('Version: ' + release), lang + ' inconsistent installation guide');
  assert.match(install, /Commit: [0-9a-f]{40}/);
  for (const [html, page] of [
    [home, 'infrastructure'], [home, 'data'],
    [project, 'infrastructure/overview'], [project, 'infrastructure/installation'],
    [install, 'infrastructure/quickstart'],
  ]) {
    const href = prefix + '/' + page + '.html';
    assert.ok(html.includes('href="' + href + '"'), 'Missing link to ' + href);
    await read(page);
  }

  // Keep bookmarks to the previous overview working without a second source route.
  await writeFile(join(dir, 'infrastructure/index.html'),
    `<!doctype html><html lang="${lang}"><meta charset="utf-8"><title>Orisema Infrastructure</title>` +
    '<meta http-equiv="refresh" content="0;url=./overview.html">' +
    '<a href="./overview.html">Orisema Infrastructure</a></html>\n');
  console.log(lang, release, 'OK');
}
