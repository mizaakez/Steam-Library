# Security Policy

The security of project users and their personal information is important. Please handle suspected vulnerabilities and exposed credentials responsibly.

## Supported versions

Steam Library is an Early Access project. Security fixes are evaluated against the current source on the main branch. Older pre-release APKs may not contain the latest corrections.

## Reporting a vulnerability

Do not publish exploit details, personal data, API keys, access tokens, or account credentials in a public issue.

Report suspected vulnerabilities privately to the repository maintainer through GitHub's available private contact or vulnerability-reporting options. Include:

- The affected application version or source revision.
- The component or feature involved.
- A concise description of the potential impact.
- Reproduction details that do not expose real user data or credentials.

Please allow the maintainer an opportunity to review the report before making vulnerability details public.

## Credential handling

Never commit API keys, passwords, access tokens, private certificates, keystores, signing passwords, or personal account information. Local signing files and configuration should remain outside version control.

If a credential is accidentally published, revoke or rotate it immediately and remove the exposed value from active configuration. Deleting a file in a later commit does not invalidate a credential that has already been exposed.

## Responsible testing

Only test accounts, devices, services, and systems that you own or are explicitly authorized to assess. Do not access another person's Steam account or attempt to bypass platform protections.
