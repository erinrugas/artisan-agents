# Laravel and React security checks

Apply only relevant sections. These are review prompts, not universal settings
or evidence that the destination project has a defect.

## Authentication, permissions, and long-lived workers

- Identify the actual session/Sanctum/token model. Check login regeneration where
  applicable, expiry, logout/revocation, account status, and recovery/verification
  flows without weakening the project's approved policy.
- Trace server-side object ownership and staff/tenant permissions for reads,
  writes, nested resources, downloads, and broadcasts. Test another permitted
  account's identifier, not just a nonexistent ID. Keep 403/404 behavior consistent
  with the project's disclosure policy.
- Inspect validated write fields and mass assignment; do not let callers set
  roles, owner/tenant IDs, payment status, or other server-owned attributes.
  Review API Resources and Inertia props for accidental sensitive fields.
- In Octane or other long-lived workers, ensure request/user/tenant data does not
  persist through shared services, static state, or caches. Follow the project's
  scoped-service rules and existing runtime checks; do not impose an Octane setup
  on a conventional PHP deployment.

## Browser sessions, SSR, and API proxies

- Check cookie Secure, HttpOnly, SameSite, path/domain scope, lifetime, and deletion
  against the actual authentication architecture. Keep customer and privileged
  sessions separated when the application has distinct portals or guards.
- Trace CSRF protection for cookie-authenticated writes at the browser-facing
  entry point, including a proxy that later sends a bearer header. HttpOnly,
  SameSite, CORS, and authentication are not interchangeable CSRF defenses. Use
  the framework's supported protections; do not blanket-disable middleware.
- Keep upstream hosts controlled by the server and review route/path allowlists,
  methods, redirect handling, forwarded credentials, and trusted proxy/IP headers.
  Client-selected URLs must not turn a proxy or remote fetch into unrestricted
  server-side access. Use existing destination restrictions for remote fetches.
- Review return URLs against the intended origin/path policy using parsed URLs,
  including normalization and protocol-relative/backslash cases. Do not trust a
  prefix check alone or broaden allowed destinations as an incidental fix.
- Keep server secrets out of browser bundles, public env variables, RPC results,
  serialized props, hydration, logs, and errors. Type assertions and `fetch<T>`
  do not validate external data. Reuse existing runtime schemas where relevant.
- Review private responses across SSR/query/CDN/service-worker caches. Cache keys
  and invalidation must respect identity/tenant boundaries; review success and
  error responses and account switching. Apply private/no-store behavior where
  appropriate rather than disabling all public caching.

## Content, uploads, and data processing

- Prefer React's escaping. For deliberate HTML injection, rich text, links, and
  embeds, use existing reviewed sanitization and URL policies. CSP complements
  these controls; it does not replace escaping or authorization. Preserve nonce
  and third-party requirements instead of copying an API-only CSP to an HTML app.
- Validate uploads on the server for allowed content, size/count, and processing
  limits, not only browser extensions or client MIME. Check ownership before
  attaching files, private download access, storage visibility, generated paths,
  and sensitive metadata. Do not make private documents publicly accessible to
  simplify previews. Use existing scanning/re-encoding when policy requires it.
- Use bound query parameters and allowlisted identifiers/orderings for dynamic
  queries. Check relevant command/path traversal and outbound URL boundaries.
  Do not log raw credentials, personal documents, or complete sensitive payloads.

## API access and resource limits

- Check object-level and action-level permissions on detail, list, search, bulk,
  nested-resource, export, and download paths. A token scope or successful login
  alone does not establish ownership. Check list results and counts for records
  outside the caller's permitted tenant or account.
- Restrict writable and returned properties. Use explicit validated fields and
  existing policies/resources; passing all request fields into a model update
  can expose server-owned attributes. Check related record IDs independently.
- Review bounds on pagination, batch operations, search complexity, relationship
  includes, uploads, exports, and remote fetches. Client-selected sizes and nested
  includes must not create unlimited database, memory, or downstream work. Use
  existing product limits and report missing controls with a concrete trigger.
- Check authentication, CSRF where applicable, and abuse controls at the actual
  entry point, including frontend proxies and server functions. Expensive reads
  can need protection as well as writes. A rate limit alone does not bound the
  cost of one request.
- Treat N+1 queries as a performance finding by default. Describe a security
  impact only when there is evidence of an exposed resource-exhaustion path or
  data leak. Use code tracing or bounded isolated tests; do not demonstrate the
  impact by exhausting a shared service.

## Payments, callbacks, and abuse controls

- Use the provider's documented verification through established libraries and
  existing project integration; reject missing/invalid verification configuration.
  Check correlation to server-owned records, amount/currency, allowed transitions,
  idempotency, duplicate/out-of-order events, and concurrency where relevant.
  A browser success redirect is not proof of payment. No real charges or provider
  callbacks are needed for a local review.
- Preserve approved rate-limit scopes and trusted client identity. Check sensitive
  auth/recovery/write endpoints and existing tests rather than copying a fixed
  threshold from another application. Distinguish policy differences from a
  demonstrated missing or ineffective protection.

## Framework and standards references

Use the installed framework version's docs; these links are navigation aids and
are not a claim that a current dependency audit or live review was performed.

- [Laravel documentation](https://laravel.com/docs): authorization, validation,
  CSRF, Sanctum, filesystem, Octane, and HTTP testing for the installed version.
- [React DOM guidance](https://react.dev/reference/react-dom/components/common#dangerously-setting-the-inner-html).
- [TanStack Start documentation](https://tanstack.com/start/latest/docs/framework/react/overview): installed version's server-function and middleware guidance when applicable.
- [OWASP Cheat Sheet Series](https://cheatsheetseries.owasp.org/): Authorization,
  CSRF Prevention, Session Management, File Upload, SSRF Prevention, and XSS
  Prevention cheat sheets for the relevant boundary.
