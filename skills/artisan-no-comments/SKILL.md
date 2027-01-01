---
name: artisan-no-comments
description: >-
  Review or remove redundant comments in a requested diff or file set. Keep legal notices, API docs, tool directives, and useful explanations. A comment pass does not permit a code rewrite.
---

# Clean Up Comments

Read the project rules and the requested files or diff. A review gets findings;
a cleanup request can edit comments in that scope. Leave unrelated work alone.
This doesn't require another agent or a repository-wide comment sweep.

## Decide what to remove

Read nearby code and callers first. Good candidates are narration of the next
statement, stale banners, repeated explanations, and old commented-out code.
Check that removing them won't erase an unresolved requirement or useful evidence.

A clearer name can make a comment unnecessary, but renaming or restructuring code
needs that editing scope. Otherwise suggest the change separately.

Keep comments that matter:

- Legal/license notices and required attribution.
- Public API docs, PHPDoc/type information, examples, and generated-code markers.
- Compiler, lint, formatter, type-checker, bundler, coverage, and codegen directives,
  including suppressions and pure annotations that affect checks or output.
- Non-obvious safety, concurrency, data, compatibility, or external-service rules,
  with useful issue/RFC links.
- TODOs and product requirements that are still unresolved.

Check framework docs/source when a comment describes an external constraint.
If you can't verify the claim, keep it and explain the uncertainty. Length alone
isn't a reason to delete useful information.

## Check the edit

Make careful, syntax-aware changes. Don't strip comments with a global regex;
it can damage strings, URLs, templates, and tool directives. Read the diff and
run relevant existing checks when comments affect tools, docs tests, or runtime
behavior.

Don't suppress failures to get a clean result. Report what was removed, useful
comments retained, and code improvements outside scope. Don't delete guards,
change product behavior, or publish as part of comment cleanup.
