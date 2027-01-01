import conventionalCommits from 'conventional-changelog-conventionalcommits';

const types = [
  { type: 'feat', section: 'Minor Changes' },
  { type: 'fix', section: 'Patch Changes' },
  { type: 'perf', section: 'Performance Improvements' },
  { type: 'docs', section: 'Documentation' },
  { type: 'refactor', section: 'Refactoring' },
  { type: 'revert', section: 'Reverts' },
  { type: 'test', section: 'Tests' },
  { type: 'build', section: 'Build' },
  { type: 'ci', section: 'CI' },
  { type: 'chore', section: 'Maintenance' },
];
const { writer } = conventionalCommits({ types });

export default {
  branches: ['main'],
  tagFormat: 'v${version}',
  plugins: [
    ['@semantic-release/commit-analyzer', { preset: 'conventionalcommits' }],
    ['@semantic-release/release-notes-generator', {
      preset: 'conventionalcommits',
      presetConfig: { types },
      writerOpts: {
        commitPartial(context, commit) {
          const summary = writer.commitPartial(context, commit);
          return commit.body ? `${summary}\n\n${commit.body}` : summary;
        },
        footerPartial: () => `
### Updating your project

Skills still install from \`main\`; this release does not update existing project copies automatically. Review local skill edits before updating. See the [installation and update instructions](https://github.com/erinrugas/artisan-agents/blob/main/docs/installation.md#update-and-remove-skills).
`,
      },
    }],
    ['@semantic-release/github', {
      successComment: false,
      failComment: false,
      failTitle: false,
      releasedLabels: false,
      labels: false,
    }],
  ],
};
