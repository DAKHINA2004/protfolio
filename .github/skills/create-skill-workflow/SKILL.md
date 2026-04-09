---
name: create-skill-workflow
description: 'Create or refine a VS Code agent SKILL.md with correct frontmatter, clear triggers, workflow steps, and validation checks. Use when asked to create a skill, convert a chat workflow into a reusable skill, or fix skill discovery and invocation issues.'
argument-hint: 'Outcome, scope (workspace or personal), and depth (checklist or full workflow)'
user-invocable: true
---

# Create Skill Workflow

## What This Skill Produces
- A complete SKILL.md at a valid skill path with correct frontmatter.
- A reusable workflow section with steps, decision points, and completion checks.
- A short follow-up query set for unresolved ambiguities.

## When to Use
- User asks to create a new SKILL.md.
- User wants to turn a repeated chat process into a reusable skill.
- Skill exists but is not discovered or not invoked as expected.

## Inputs To Collect
- Desired outcome of the skill.
- Scope: workspace or personal.
- Depth: quick checklist or full multi-step workflow.
- Any explicit style rule, such as: message the user for any query.
- Confirmation permission before any file creation or edit.

## Procedure
1. Load the relevant customization guidance before editing.
2. Extract workflow signals from conversation:
- Ordered steps the user repeatedly follows.
- Branching decisions and fallback choices.
- Quality criteria that define done.
3. If workflow is unclear, ask focused questions:
- What outcome should this skill produce?
- Workspace-scoped or personal?
- Quick checklist or full workflow?
4. Choose destination path:
- Workspace: .github/skills/<skill-name>/SKILL.md
- Personal: ~/.copilot/skills/<skill-name>/SKILL.md
5. Draft SKILL.md using required frontmatter:
- name matches folder name and uses lowercase plus hyphens.
- description includes concrete trigger phrases.
- optional argument-hint for slash command help.
6. Write body sections:
- What the skill does.
- When to use.
- Step-by-step procedure.
- Decision points.
- Completion checks.
7. Add explicit communication rule when requested:
- If requirement says to message user for queries, include a mandatory user-message checkpoint before any file creation or edit.
8. Validate:
- Path and filename are correct.
- YAML frontmatter parses correctly.
- Description is specific and discoverable.
- Body is concise and actionable.
9. Iterate:
- Identify weak or ambiguous parts.
- Ask only high-value follow-up questions.
- Finalize once gaps are resolved.

## Decision Points
- If scope is unknown, default to workspace and state assumption.
- If no workflow emerges from conversation, use a generic create-skill workflow and ask follow-up questions.
- If user requests minimal output, provide checklist mode only.
- If strict query messaging is enabled, pause and ask before every create or edit operation.

## Completion Checks
- SKILL.md exists in a valid skill folder.
- Frontmatter is valid and name matches folder.
- Description contains clear discovery keywords.
- Procedure includes an explicit pre-edit query checkpoint.
- User receives a summary plus example prompts.

## Example Prompts
- Create a workspace skill that standardizes API test prompt files.
- Turn my code review process into a reusable SKILL.md with branch logic.
- Fix this SKILL.md so it is auto-discoverable by trigger phrases.
