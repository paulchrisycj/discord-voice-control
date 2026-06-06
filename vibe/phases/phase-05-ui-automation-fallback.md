# Phase 5: UI Automation Fallback

## Goal
Implement the fallback control path for mute and deafen using macOS UI automation, only for the same two MVP actions.

## Scope
This phase adds resilience when the shortcut path is unavailable or insufficient. It must not expand the product into general Discord automation.

## Work Items
- Implement a `UiAutomationController` behind the shared Discord control interface.
- Add permission probes for Accessibility and any other required macOS automation permissions.
- Use stable UI selectors or Accessibility metadata where possible.
- Avoid coordinate-based clicking unless Phase 1 explicitly accepted it as a temporary local-only compromise.
- Read pre-action state when possible.
- Perform one fallback attempt at most.
- Read post-action state when possible.
- Normalize UI automation failures into stable reason codes.
- Add fallback routing rules in the application layer:
  - shortcut unavailable may route to fallback
  - shortcut failed may route to fallback only when Phase 1 approved it
  - shortcut unknown may route to fallback only when it cannot double-toggle accidentally
- Ensure fallback behavior does not create an uncontrolled second toggle.

## Fallback Safety Rules
- Never run fallback if it might invert a state that the primary path already changed.
- Never report success from UI automation unless state evidence supports it.
- If Discord UI changes and selectors fail, return a clear failed result.
- Missing Accessibility permission must be user-actionable.
- Fallback should not inspect or expose message, server, or channel content.

## Acceptance Criteria
- The fallback adapter can represent unavailable, failed, unknown, and success outcomes.
- Missing Accessibility permission is detected and reported clearly.
- Fallback is attempted no more than once per user invocation.
- Fallback does not run after an ambiguous shortcut attempt unless it is safe.
- UI selector failures do not leak raw automation errors to the user.
- Mocked tests cover all fallback routing decisions.
- Manual validation confirms whether the fallback disrupts focus and whether that disruption is acceptable.

## Deliverables
- UI automation adapter.
- Permission probes and setup messaging.
- Fallback routing implementation.
- Tests for fallback selection and failure normalization.
- Updated manual validation checklist.

## Phase Gate
Proceed when fallback either works safely enough for MVP or is intentionally disabled with clear status messaging.
