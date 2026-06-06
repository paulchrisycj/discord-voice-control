# Phase 6: Confirmation And User Feedback

## Goal
Finalize how the extension confirms state changes and communicates every outcome to the user.

## Scope
This phase turns mechanism results into a high-trust user experience. It should refine copy and semantics before broad testing.

## Work Items
- Implement a confirmation service that compares expected state transitions with available evidence.
- Support confirmation sources approved in Phase 1, such as:
  - Accessibility state read
  - Discord RPC read, if approved for MVP
  - other documented direct or indirect evidence
- Define state transition rules:
  - unmuted to muted
  - muted to unmuted
  - undeafened to deafened
  - deafened to undeafened
- Account for deafen side effects if Discord muting behavior changes when deafen is toggled.
- Create message templates for every reason code.
- Keep success messages result-state oriented, such as "Muted" or "Undeafened".
- Keep failed and unavailable messages action-oriented, such as "Discord is not running" or "Accessibility permission is required".
- Use Raycast toasts or HUD feedback consistently for no-view commands.
- Ensure status command uses the same underlying result and message vocabulary.

## Message Rules
- Do not say "muted" unless the result is confirmed by approved evidence.
- Do not say "deafened" unless the result is confirmed by approved evidence.
- Use `unknown` when the action may have happened but confirmation failed.
- Use `unavailable` when prerequisites are missing before the attempt.
- Use `failed` when the attempt ran and did not complete as intended.
- Keep diagnostic detail out of normal user-facing messages.

## Acceptance Criteria
- Every stable reason code has exactly one default user-facing message.
- Success messages describe the resulting state, not just the attempted action.
- Failure and unavailable messages include a practical next step when possible.
- Unknown outcomes never imply state change.
- The status command and action commands share message rules.
- Tests cover every message template and prevent success wording in non-success outcomes.

## Deliverables
- Confirmation service.
- Message catalog.
- Result-to-toast/HUD mapping.
- Tests for state transitions and message safety.
- Updated product copy notes.

## Phase Gate
Proceed when user feedback is consistent, concise, and aligned with the product trust requirement.
