import { config } from '@n8n/node-cli/eslint';

export default [
  ...config,
  {
    // The overrides field here is deliberate: it pins vulnerable dev-only
    // transitive dependencies (minimatch, domutils, css-what, uuid, glob) to
    // patched versions for dependabot security remediation. This package
    // ships zero runtime dependencies, so overrides cannot reach end-user
    // installs and the rule's isolation rationale does not apply.
    files: ['package.json'],
    rules: {
      '@n8n/community-nodes/no-overrides-field': 'off',
    },
  },
];
