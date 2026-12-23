import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';

const read = (path) => fs.readFileSync(new URL(path, import.meta.url), 'utf8');
const es = JSON.parse(read('../src/lang/es.json'));
const en = JSON.parse(read('../src/lang/en.json'));

const flatten = (node, prefix = '') =>
    Object.entries(node).flatMap(([key, value]) =>
        typeof value === 'object' ? flatten(value, `${prefix}${key}.`) : [[prefix + key, value]]);

// Los datos importan imágenes, que Node no puede cargar: se quitan los import y se deja el nombre como texto.
const projectsSource = read('../src/data/projects.js')
    .replace(/^import (\w+) from '(.+)';$/gm, "const $1 = '$2';");
const { projects } = await import(`data:text/javascript,${encodeURIComponent(projectsSource)}`);

test('español e inglés tienen las mismas claves', () => {
    assert.deepEqual(flatten(en).map(([key]) => key), flatten(es).map(([key]) => key));
});

test('ningún texto está vacío', () => {
    for (const [key, value] of [...flatten(es), ...flatten(en)]) assert.ok(value.trim(), key);
});

test('cada proyecto tiene textos, imagen y enlaces válidos', () => {
    assert.deepEqual(projects.map(({ id }) => id), Object.keys(es.projects.items));
    for (const { id, image, demo, repo } of projects) {
        assert.ok(fs.existsSync(new URL(`../src/data/${image}`, import.meta.url)), `falta la imagen de ${id}`);
        assert.match(demo, /^https:\/\//);
        if (repo) assert.match(repo, /^https:\/\/github\.com\//);
    }
});
