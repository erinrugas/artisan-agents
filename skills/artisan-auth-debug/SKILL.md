---
name: artisan-auth-debug
description: >-
  Diagnose login, session, cookie, token, role, or permission failures, including unexpected 401/403 responses. Trace the browser and servers using the project authentication setup.
---

# Debug Authentication

Read project instructions and relevant authentication/security docs. Work out the
expected result, reported failure, and auth model: cookies, tokens, OAuth, SSO,
or a mix. Use installed auth skills and version-matched Boost guidance where
available. No Artisan spec templates are required.

## Workflow

1. **Follow the request.** Check the browser request, frontend server/proxy,
   Laravel middleware and guard, then role and policy checks.
2. **Check the setup.** Review the relevant domain, CORS, cookie flags, session
   lifetime, and token expiry settings without exposing credentials.
3. **Reproduce narrowly.** Use a concrete example and an existing isolated test
   or safe check where practical. Separate setup failures from an auth bug.
4. **Explain the cause.** Point to the relevant code/config and say which parts
   were reproduced, found in code, or remain uncertain.
5. **Propose the fix.** Include a regression check and how to confirm it works.
   Apply a fix only when requested or already approved.

For an SSR app or proxy, trace the browser cookie and upstream authentication
separately. Sending a bearer header upstream doesn't remove CSRF concerns from
a browser-facing cookie-authenticated route.

Keep least privilege. Don't bypass permissions or weaken security controls to
make login work. Don't edit data or reset services for a diagnosis alone.
