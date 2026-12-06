---
name: security-best-practices
description: >-
  Use for secure-by-default coding guidance in supported Python, JavaScript,
  TypeScript, and Go contexts. For security reviews, vulnerability reports,
  OWASP analysis, or SAST/SCA requests, use the shared security-review skill.
metadata:
  author: openai
---

# Security Best Practices

This companion skill supports secure-by-default implementation work. It does not
own the security-review workflow or its report format.

## Secure implementation workflow

1. Identify the languages and primary frameworks in the requested scope.
2. Read only the matching files in `references/`. For a full-stack application,
   include both frontend and backend references when available.
3. Follow the active repository's architecture, validation, and security policy.
   Treat generic examples as guidance to assess, not instructions that override
   local requirements.
4. If no matching reference exists, say so. Use authoritative current
   documentation when needed; state uncertainty rather than inventing rules.
5. Implement only the secure-coding changes the user requested and preserve
   application behavior. Validate using the repository's configured checks.

When the user asks for a security review or vulnerability report, follow
[`../../../.agents/skills/security-review/SKILL.md`](../../../.agents/skills/security-review/SKILL.md)
instead. Do not create a separate report or apply review fixes under this
companion skill.

## Reference guidance

- Load only language/framework references that match the task.
- Do not load every reference just because it exists.
- Treat examples and pattern matches as leads; verify framework behavior and
  current recommendations before relying on them.
- Do not assume TLS, cookie, or deployment configuration without inspecting the
  target environment.
