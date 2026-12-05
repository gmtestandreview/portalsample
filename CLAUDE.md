# CLAUDE.md

@AGENTS.md

## Claude Code operating instructions

- `AGENTS.md` is the canonical shared policy. The explicit import works with
  both current and older Claude Code sessions; keep shared rules there rather
  than copying them here.
- Use Claude Code's native skill invocation and specialist subagents when
  available. Apply the mandatory A Team triggers in
  `skills/using-a-team/SKILL.md` and the shared discovery workflow. Pass the
  relevant policy, task scope and evidence requirements to delegated agents;
  verify their output rather than assuming compliance.
- For task-specific guidance, explicitly read the linked references and matching
  `.github/instructions/` files after the required secret scan. Discover
  applicable nested `CLAUDE.md`, `AGENTS.md` and `.claude/rules/`; escalate
  material conflicts. A Markdown link alone does not load a policy.
- Keep this adapter concise. Store shared standards in `AGENTS.md`, conditional
  guidance in the referenced files or existing scoped rules, and complex
  workflows in skills. Do not create a second authoritative copy of shared
  policy.
- Apply the canonical Storybook workflow and visible-change `/ui-review` offer
  from the imported `AGENTS.md`. The Storybook-managed instruction block is
  maintained there only; reconcile any duplicate block reintroduced by an
  upgrade before committing policy changes.
- Do not treat instructions as a security enforcement mechanism. Use configured
  permissions, hooks and CI as required; do not modify them without
  authorisation. For agent-initiated file reads, follow the canonical secrets
  protocol, including fail-closed handling.
- After instruction changes, verify actual loading in a fresh Claude Code
  session using `/memory` or `/context all` where supported; use
  `/doctor prompt-audit` where available. Check nested rules and imported files.
  Report unverified loading rather than assuming the import worked.
