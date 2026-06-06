# Phase 4: Shortcut Control Path

## Goal
Implement the primary shortcut-based control path for toggle mute and toggle deafen.

## Scope
This phase implements the preferred low-maintenance control route selected in Phase 1. It must keep raw automation inside infrastructure adapters.

## Work Items
- Implement a `ShortcutController` behind the shared Discord control interface.
- Support the configured shortcut mapping for mute and deafen.
- Target the selected Discord app variant.
- Check prerequisites before dispatch:
  - Discord is running.
  - Shortcut settings are present.
  - Required macOS permissions are available.
  - Phase 1 prerequisites for focus behavior are satisfied.
- Dispatch only one shortcut attempt per command invocation.
- Apply timeout handling.
- Normalize shortcut execution errors into stable reason codes.
- Use the confirmation strategy from Phase 1 before returning success.
- Return `unknown` or `failed` when dispatch succeeds but state confirmation is unavailable or contradictory.
- Log mechanism, reason code, and diagnostic details locally when diagnostic logging is enabled.

## Implementation Rules
- Command handlers should call application use cases, not shortcut utilities directly.
- Shell or AppleScript output must not escape infrastructure code.
- Shortcut dispatch alone is not success. It must be paired with approved confirmation evidence.
- Retrying uncontrolled key events is not allowed.

## Acceptance Criteria
- Toggle Mute attempts the configured shortcut path.
- Toggle Deafen attempts the configured shortcut path.
- Each command reports the resulting state only when confirmation supports it.
- Discord-not-running maps to an unavailable result before shortcut dispatch.
- Missing permission maps to an actionable unavailable or failed result.
- Shortcut failures produce user-safe messages.
- Fallback is not attempted in this phase unless the application orchestration already has a tested route for it.
- Unit and mocked integration tests cover shortcut success, unavailable, failed, and unknown outcomes.

## Deliverables
- Shortcut adapter.
- Application orchestration for shortcut mechanism.
- Tests for shortcut result mapping.
- Manual validation notes for both toggle actions from another focused app.

## Phase Gate
Proceed when the shortcut path can be attempted safely and never reports a misleading success.
