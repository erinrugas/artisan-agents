---
name: artisan-deploy
description: >-
  Check release readiness and run an existing deployment process only when approved. Use for staging, production, preflight, or rollback work. A readiness question does not permit deployment.
---

# Check and Deploy a Release

Read project instructions, deployment docs, CI, release scripts, and relevant
runtime guidance. Confirm the app, environment, exact commit or immutable build,
and the action the user approved. A safety check or runbook request leaves the
target environment unchanged.

Merging, publishing a build, creating a release, and deploying it are different
operations. Permission for one doesn't cover all of them. Don't use a moving tag,
current branch, or stale tracking ref as proof of the intended release.

## Check readiness

1. **Read the change.** Check affected code, configuration names, dependencies,
   migrations, assets, workers, and API contracts. Redact secrets; don't print
   live environment files.
2. **Check the release requirements.** Confirm tests, review, security checks, and
   branch rules for this exact build. Keep missing, pending, failed, and older
   results separate. Don't replace required remote checks with unrelated local
   evidence or bypass a failed gate.
3. **Read the commands.** Use the project's existing release process. Check what
   its options actually do before running anything, including a supposed dry run.
   Don't trigger remote CI or other mutations just to assess readiness.
4. **Check recovery.** Find the rollout order, health checks, and previous usable
   build. Check migration compatibility and required backups. Reverting an image
   doesn't undo schema changes or recover lost data.
5. **Report the proposed action.** Give the target, build, exact command, completed
   checks, blockers, and recovery steps. Prepare this before asking for missing
   approval. If approval already covers the deployment, don't ask again.

Use installed Laravel/Boost runtime guidance. Check React build and SSR needs,
and separate frontend/backend releases when they are separate builds. Don't add
a hosting provider, container setup, or infrastructure framework for this task.

## Run an approved deployment

Recheck the target and build just before running it. If either changed, resolve
that first. Follow the existing migration and worker sequence, run the approved
command, and observe its result. Don't operate on other environments, publish,
merge, or rerun CI outside the allowed task.

A queued workflow is pending. A successful build isn't a healthy deployment.

## Check the result

Confirm the running version and the project's health checks: relevant routes,
assets, errors, workers, and realtime services. Use safe smoke tests. Don't invent
checks that create production transactions, send messages, or move money.

If it fails, identify the first failed stage. Use the documented rollback only
when allowed. Don't blindly reverse migrations, restore data, or delete volumes.
Check recovery before calling the previous release healthy.

Report the environment, running version, results, and remaining problems. If you
only checked readiness, say nothing was deployed. Save notes only where allowed
and follow the project's privacy rules.
