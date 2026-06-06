# Phase 3: Status And Capability Detection

## Goal
Implement the `Check Voice Control Status` command and shared capability checks so users can understand whether actions are currently usable before trying them.

## Scope
This phase focuses on detection and explanation, not state-changing behavior.

## Work Items
- Detect whether Discord is installed.
- Detect whether Discord is running.
- Detect the selected Discord variant if Phase 1 allows stable, PTB, or Canary.
- Detect whether required macOS permissions appear available.
- Detect whether the configured shortcut path has enough settings to attempt an action.
- Detect whether UI automation fallback has enough permissions and selectors to attempt an action.
- Add preference reads for selected mechanism, app target, shortcut mapping, and diagnostic logging opt-in.
- Build status result mapping for:
  - ready
  - unavailable because Discord is not running
  - unavailable because no valid voice context is detectable
  - degraded because control may work but confirmation is unavailable
  - blocked because macOS permissions are missing
  - blocked because setup is incomplete
- Add user-facing actions where useful, such as opening extension preferences.

## Status UX Rules
- Status should explain the current readiness in user terms.
- Status should distinguish missing setup from runtime unavailability.
- Status should avoid raw script, shell, or OS error text.
- Status should tell the user the next useful step when one exists.
- Status should not expose Discord account, server, or channel content.

## Acceptance Criteria
- The status command reports Discord installed/running state.
- The status command reports selected primary and fallback mechanisms.
- Missing permission states are clear and actionable.
- Missing shortcut configuration is clear and actionable.
- If voice context cannot be confidently detected, the command says so without implying failure in Discord itself.
- Capability checks are reusable by toggle actions.
- Unit tests cover capability-to-message mapping.

## Deliverables
- Status command implementation.
- Capability probe interfaces.
- Preference access layer.
- Status result tests.
- Updated setup notes for required permissions and preferences.

## Phase Gate
Proceed when a user can run the status command and understand whether the extension is ready to attempt a mute/deafen action.
