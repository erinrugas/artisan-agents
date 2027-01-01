import semanticRelease, { getLogger, resolveConfig, resolveEnvCi } from '@semantic-release/core';
import config from '../release.config.js';

export function assertReleaseContext(env) {
  const required = {
    GITHUB_ACTIONS: 'true',
    GITHUB_REPOSITORY: 'erinrugas/artisan-agents',
    GITHUB_REF: 'refs/heads/main',
    GITHUB_ACTOR: 'erinrugas',
    GITHUB_TRIGGERING_ACTOR: 'erinrugas',
  };
  if (Object.entries(required).some(([key, value]) => env[key] !== value)
      || !['push', 'workflow_dispatch'].includes(env.GITHUB_EVENT_NAME)) {
    throw new Error('Publishing requires an owner-triggered GitHub Actions run on artisan-agents main.');
  }
  if (!env.GITHUB_TOKEN?.trim()) {
    throw new Error('Publishing requires the release job GITHUB_TOKEN.');
  }
}

export async function runRelease({ cwd = process.cwd(), env = process.env,
  stdout = process.stdout, stderr = process.stderr } = {}) {
  assertReleaseContext(env);
  const context = {
    cwd, env, stdout, stderr,
    envCi: resolveEnvCi({ cwd, env }),
    logger: getLogger({ stdout, stderr }),
  };
  const { options, plugins } = await resolveConfig(context, {
    ...config,
    repositoryUrl: 'https://github.com/erinrugas/artisan-agents.git',
    ci: true,
    dryRun: false,
  }, { buildPlugins: true });
  return semanticRelease({ context: { ...context, options }, plugins });
}

if (import.meta.main) {
  await runRelease();
}
