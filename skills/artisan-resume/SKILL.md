---
name: artisan-resume
description: >-
  Pick up work from a named plan or checkpoint after a break. Compare its status with current code and test evidence before reporting progress or continuing approved work.
---

# Resume Work

Use the named plan/checkpoint and current project instructions. Read relevant
requirements and the repos involved. If several plans could match and the task
is unclear, ask which one the user means. Don't create a second status system.

## Workflow

1. **Check current state.** Read the branch/commit, staged and unstaged changes,
   and files for the next task. Old notes are historical, not proof of the current
   tree. Don't fetch, pull, stash, switch branches, or discard work to match them.
2. **Compare the claims.** Separate code that exists, checks run now, older
   reported results, and work still blocked or untested. Rerun a focused check
   when drift matters; don't repeat an expensive suite without a reason.
3. **Find the next task.** Check remaining scope and dependencies against current
   code. Use installed framework guidance and verify the Laravel/frontend split
   instead of trusting a stale stack description.
4. **Follow the request.** For a status or handoff, report the next step and stop.
   If continuation is requested and permission still covers it, continue only
   the remaining work. Old permission for another task, commit, or deployment
   isn't blanket permission now.

Update a saved checkpoint only when that file is allowed to change. Keep useful
status, file references, checks, blockers, and the next step. Don't store private
reasoning or full chat transcripts. A checkpoint doesn't prove current remote
integration or deployment.
