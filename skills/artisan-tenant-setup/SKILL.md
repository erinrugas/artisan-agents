---
name: artisan-tenant-setup
description: >-
  Set up a tenant or customer workspace and check data isolation when the project has a multi-tenant workspace model. Use for requested onboarding work, following its existing rules.
---

# Set Up a Tenant Workspace

Read the project's tenancy, security, and onboarding rules first. Confirm that
"tenant" means an isolated workspace/account in this application. Don't assume
a rental tenant or a new user needs an organization or admin roles.

If the ownership model or allowed changes are unclear, settle that before writing
data. Follow existing permissions; inspecting or planning onboarding alone doesn't
permit creating records or running seeders. No Artisan spec templates are required.

## Workflow

1. **Find the existing process.** Check models, role rules, fixtures, and any
   onboarding command or seeder. Follow the project's design rather than inventing
   a new tenancy system.
2. **Create only approved data.** For a requested setup, create the tenant and
   initial users/roles that the project actually requires. Seed only its baseline
   data in the allowed environment.
3. **Check isolation.** Check the intended access and at least one denied
   cross-tenant case. Confirm ownership/scoping on reads and writes.
4. **Report the result.** State the records or setup changed, checks run, and
   anything still missing. Keep credentials and private data out of the report.

Prefer the existing repeatable onboarding process. Don't reset shared data,
change global permissions, or give a user broader access just to finish setup.
