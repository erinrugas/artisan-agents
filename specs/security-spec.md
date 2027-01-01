# Security Spec Template

Use this file for threat model, controls, and security acceptance criteria.
This optional template complements existing approved project requirements. Fill
only relevant sections; do not create a second security policy or copy another
application's limits and session settings.

## Data Classification
- Sensitive data classes:
- Retention requirements:
- Redaction rules:

## Auth and Authorization
- Authentication model:
- Roles/permissions model:
- Session/token rules:
- Object ownership, tenant, and privileged-portal boundaries:
- Cookie/CSRF model and trusted frontend/proxy boundaries:

## Threat Model
- Entry points:
- Top risks:
- Abuse cases:

## Required Controls
- Input validation rules:
- Rate limits:
- Secrets and key handling:
- File upload constraints:
- Private response, SSR hydration, and cache rules:
- Frontend HTML/URL handling and server-only secrets:
- Callback verification, record correlation, and idempotency where applicable:

## Verification
- Required security tests:
- Relevant allowed/denied cases, isolated fixtures, and exact commands:
- Reproduced findings versus inspection evidence and unverified boundaries:
- Logging/audit requirements:
- Release gate:
