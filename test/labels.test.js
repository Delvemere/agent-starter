'use strict';

const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const root = path.join(__dirname, '..');
const labels = JSON.parse(fs.readFileSync(path.join(root, '.github/labels.json'), 'utf8'));
const workflow = fs.readFileSync(path.join(root, '.github/workflows/labels.yml'), 'utf8');

test('labels.json lists the three agent labels', () => {
  assert.deepEqual(labels.map((l) => l.name), ['ready', 'needs-jp', 'later']);
});

test('each label has a valid color and a short description', () => {
  for (const label of labels) {
    assert.match(label.color, /^[0-9a-f]{6}$/, `${label.name} color`);
    assert.ok(label.description.length > 0, `${label.name} has a description`);
    assert.ok(label.description.length <= 100, `${label.name} description fits GitHub's 100 character limit`);
  }
});

test('labels workflow reads labels.json, can write labels, and runs on main and by hand', () => {
  assert.match(workflow, /\.github\/labels\.json/);
  assert.match(workflow, /issues: write/);
  assert.match(workflow, /branches: \[main\]/);
  assert.match(workflow, /workflow_dispatch:/);
});
