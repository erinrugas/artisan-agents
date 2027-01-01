import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { mkdtemp, writeFile, rm, readFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';
import { Writable } from 'node:stream';
import test from 'node:test';
import { analyzeCommits } from '@semantic-release/commit-analyzer';
import { generateNotes } from '@semantic-release/release-notes-generator';
import semanticRelease, { getLogger, resolveConfig, resolveEnvCi } from '@semantic-release/core';
import { assertReleaseContext, runRelease } from '../.github/release.mjs';
import config from '../release.config.js';

const logger = { log() {}, error() {}, success() {} };
const analyze = (messages) => analyzeCommits(config.plugins[0][1], {
  cwd: process.cwd(), logger,
  commits: messages.map((message) => ({ message })),
});

for (const [message, expected] of [
  ['feat(plan): add acceptance criteria', 'minor'],
  ['fix(git): preserve staged files', 'patch'],
  ['perf(review): skip repeated reads', 'patch'],
  ['feat!: rename installed skills', 'major'],
  ['refactor(git)!: change branch policy', 'major'],
  ['fix: change configuration\n\nBREAKING CHANGE: migrate the old setting', 'major'],
  ['docs: explain setup', null],
  ['chore: refresh tooling', null],
  ['ci: adjust checks', null],
  ['test: cover planning', null],
]) {
  test(`release type: ${message.split('\n')[0]}`, async () => {
    assert.equal(await analyze([message]), expected);
  });
}

test('the highest release type wins', async () => {
  assert.equal(await analyze(['fix: repair setup', 'feat: add workflow']), 'minor');
});

test('release notes include explanations, grouped changes, links, and migration steps', async () => {
  const notes = await generateNotes(config.plugins[1][1], {
    cwd: process.cwd(), logger,
    options: { repositoryUrl: 'https://github.com/erinrugas/artisan-agents.git' },
    lastRelease: { version: '1.0.0', gitTag: 'v1.0.0' },
    nextRelease: { version: '2.0.0', gitTag: 'v2.0.0' },
    commits: [
      { hash: 'abc123456789', message: 'feat!: rename skills (#123)\n\nSkill names now use an artisan prefix to avoid collisions.\n\nBREAKING CHANGE: reinstall with the artisan prefix' },
      { hash: 'def123456789', message: 'fix(git): preserve the index\n\nUnrelated staged files now remain untouched.' },
      { hash: 'fed123456789', message: 'docs: explain project updates\n\nReview local edits before refreshing installed skills.' },
    ],
  });
  for (const text of ['rename skills', 'reinstall with the artisan prefix', 'BREAKING CHANGES',
    'Minor Changes', 'Patch Changes', 'Documentation', 'Skill names now use an artisan prefix',
    'Unrelated staged files now remain untouched.', 'Review local edits before refreshing installed skills.',
    'Updating your project', '/commit/abc123456789', '/issues/123', '/compare/v1.0.0...v2.0.0']) {
    assert.ok(notes.includes(text), `Missing release-note content: ${text}`);
  }
});

test('production config permits only tag and release-note publishing', () => {
  assert.deepEqual(config.branches, ['main']);
  assert.equal(config.tagFormat, 'v${version}');
  assert.deepEqual(config.plugins.map(([name]) => name), [
    '@semantic-release/commit-analyzer',
    '@semantic-release/release-notes-generator',
    '@semantic-release/github',
  ]);
  const github = config.plugins[2][1];
  for (const key of ['successComment', 'failComment', 'failTitle', 'releasedLabels', 'labels']) {
    assert.equal(github[key], false);
  }
});

for (const [baselineTag, expectedVersion] of [[null, '1.0.0'], ['v1.0.0', '1.1.0']]) {
  test(`core dry run from ${baselineTag ?? 'no tags'} selects ${expectedVersion} without publishing`, async () => {
    const directory = await mkdtemp(join(tmpdir(), 'artisan-release-'));
    const remote = join(directory, 'remote.git');
    const checkout = join(directory, 'checkout');
    const git = (args, cwd = directory) => execFileSync('git', args, {
      cwd, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'],
      env: { ...process.env, GIT_CONFIG_NOSYSTEM: '1', GIT_CONFIG_GLOBAL: '/dev/null',
        GIT_AUTHOR_NAME: 'Release Test', GIT_AUTHOR_EMAIL: 'release@example.invalid',
        GIT_COMMITTER_NAME: 'Release Test', GIT_COMMITTER_EMAIL: 'release@example.invalid' },
    }).trim();
    try {
      git(['init', '--bare', '--initial-branch=main', remote]);
      git(['init', '-b', 'main', checkout]);
      git(['remote', 'add', 'origin', pathToFileURL(remote).href], checkout);
      await writeFile(join(checkout, 'fixture.txt'), 'baseline\n');
      git(['add', 'fixture.txt'], checkout);
      git(['commit', '-m', 'chore: baseline'], checkout);
      if (baselineTag) git(['tag', baselineTag], checkout);
      git(['push', 'origin', 'main', '--tags'], checkout);
      await writeFile(join(checkout, 'fixture.txt'), 'feature\n');
      git(['add', 'fixture.txt'], checkout);
      git(['commit', '-m', 'feat: add a workflow'], checkout);
      git(['push', 'origin', 'main'], checkout);
      const before = git(['show-ref'], remote);
      const logs = [];
      const output = new Writable({ write(chunk, encoding, callback) {
        logs.push(chunk.toString());
        callback();
      } });
      const env = {
        PATH: process.env.PATH, HOME: directory,
        GIT_CONFIG_NOSYSTEM: '1', GIT_CONFIG_GLOBAL: '/dev/null',
      };
      const context = {
        cwd: checkout, env, stdout: output, stderr: output,
        logger: getLogger({ stdout: output, stderr: output }),
        envCi: resolveEnvCi({ cwd: checkout, env }),
      };
      const { options, plugins } = await resolveConfig(context, {
        ...config, dryRun: true, ci: false, extends: [],
        repositoryUrl: pathToFileURL(remote).href,
        plugins: [config.plugins[0]],
      }, { buildPlugins: true });
      const result = await semanticRelease({ context: { ...context, options }, plugins });
      assert.ok(result && result.nextRelease, logs.join(''));
      assert.equal(result.nextRelease.version, expectedVersion);
      assert.equal(git(['show-ref'], remote), before);
      assert.equal(git(['tag', '--list'], checkout), baselineTag ?? '');
    } finally {
      await rm(directory, { recursive: true, force: true });
    }
  });
}

const releaseEnv = {
  GITHUB_ACTIONS: 'true',
  GITHUB_REPOSITORY: 'erinrugas/artisan-agents',
  GITHUB_REF: 'refs/heads/main',
  GITHUB_ACTOR: 'erinrugas',
  GITHUB_TRIGGERING_ACTOR: 'erinrugas',
  GITHUB_EVENT_NAME: 'push',
  GITHUB_TOKEN: 'test-placeholder',
};

for (const event of ['push', 'workflow_dispatch']) {
  test(`publication gate accepts owner ${event} context`, () => {
    assert.doesNotThrow(() => assertReleaseContext({ ...releaseEnv, GITHUB_EVENT_NAME: event }));
  });
}

for (const [key, value] of [
  ['GITHUB_ACTIONS', undefined],
  ['GITHUB_REPOSITORY', 'someone/artisan-agents'],
  ['GITHUB_REF', 'refs/heads/feature'],
  ['GITHUB_ACTOR', 'github-actions[bot]'],
  ['GITHUB_TRIGGERING_ACTOR', 'another-user'],
  ['GITHUB_EVENT_NAME', 'pull_request'],
  ['GITHUB_EVENT_NAME', 'pull_request_target'],
  ['GITHUB_TOKEN', ''],
]) {
  test(`publication refuses ${key}=${value ?? 'missing'} before release execution`, async () => {
    await assert.rejects(runRelease({ env: { ...releaseEnv, [key]: value } }), /Publishing requires/);
  });
}

test('the local release command refuses publication', () => {
  assert.throws(() => execFileSync(process.execPath, ['.github/release.mjs'], {
    cwd: new URL('..', import.meta.url),
    env: { PATH: process.env.PATH }, stdio: 'pipe',
  }), (error) => {
    assert.equal(error.status, 1);
    assert.match(error.stderr.toString(), /Publishing requires an owner-triggered/);
    return true;
  });
});

test('the lockfile contains no npm publisher or bundled npm dependency', async () => {
  const lock = JSON.parse(await readFile(new URL('../package-lock.json', import.meta.url), 'utf8'));
  for (const key of Object.keys(lock.packages)) {
    assert.ok(!key.endsWith('node_modules/@semantic-release/npm'), key);
    assert.ok(!key.endsWith('node_modules/npm'), key);
    assert.ok(!key.endsWith('node_modules/semantic-release'), key);
  }
});
