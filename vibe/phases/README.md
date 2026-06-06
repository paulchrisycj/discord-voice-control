# Raycast Discord Extension Implementation Phases

## Purpose
This folder contains the implementation phase plan for the MVP Raycast Discord Extension. The goal is to build a narrow local macOS utility that lets a user toggle Discord mute and deafen from Raycast, while clearly reporting when an action is available, unavailable, successful, failed, or unknown.

The plan is written for a solo developer using AI assistance. Each phase is intended to produce concrete implementation progress, validation evidence, or a go/no-go decision.

## Source Inputs
- `vibe/requirements/business-requirement.md`
- `vibe/requirements/product-rules.md`
- External platform research completed on 2026-06-06

## Platform Research Summary

### Raycast
- Raycast extensions are built with TypeScript and React. Current Raycast setup guidance lists Raycast 1.26.0 or higher, Node.js 22.14 or higher, and npm 7 or higher as development prerequisites.
- Raycast manifest command names map to files in `src`, and commands can run in `view`, `no-view`, or `menu-bar` mode.
- `no-view` commands are a good fit for fast toggle actions because they can run async work without opening a full UI.
- A `view` command is a better fit for `Check Voice Control Status` because it can show readiness, missing permissions, and troubleshooting actions.
- Raycast preferences can hold configuration such as preferred control mechanism, shortcut assumptions, app selection, and diagnostic logging opt-in.
- Raycast toasts and HUD feedback should be used for concise action outcomes.

Useful Raycast sources:
- https://developers.raycast.com/basics/getting-started
- https://developers.raycast.com/information/manifest
- https://developers.raycast.com/information/lifecycle
- https://developers.raycast.com/api-reference/preferences
- https://developers.raycast.com/api-reference/feedback/toast

### Existing Raycast Discord Extension
- The existing Raycast Store Discord extension is webhook-focused and described as sending messages to Discord channels with webhooks.
- It does not appear to cover local voice mute/deafen controls, so this MVP should be planned as a separate voice-control utility rather than an incremental webhook feature.

Source:
- https://www.raycast.com/Aayush9029/discord

### Discord API And Local Client Constraints
- Discord's Voice State object includes `self_mute` and `self_deaf`, which are the user-local states the MVP cares about.
- Discord's REST `Get Current User Voice State` can read a current user's voice state for a guild, but `Modify Current User Voice State` does not expose general self mute/deafen parameters. Its documented parameters are stage-channel-oriented fields such as `channel_id`, `suppress`, and `request_to_speak_timestamp`.
- Discord Gateway Voice State Update payloads include `self_mute` and `self_deaf`, but this is for a client establishing or updating its own voice connection, not a supported way for a Raycast extension to control the official logged-in desktop client. Avoid designs that require user tokens, selfbot behavior, or undocumented client internals.
- Discord local RPC over IPC is the closest documented local client surface. It documents `GET_VOICE_SETTINGS`, `SET_VOICE_SETTINGS`, `VOICE_SETTINGS_UPDATE`, `mute`, and `deaf`. However, RPC commands require authentication, relevant RPC voice scopes can require Discord approval, OAuth token exchange can introduce a remote auth dependency, and Discord documents voice setting lock behavior while an app is controlling settings.
- Because of these constraints, Discord RPC should start as a feasibility spike, not the assumed MVP path. It may become a confirmation/control path only if it satisfies the product's local-only, trust, and distribution requirements.

Useful Discord sources:
- https://docs.discord.com/developers/resources/voice
- https://docs.discord.com/developers/events/gateway-events
- https://docs.discord.com/developers/topics/rpc
- https://docs.discord.com/developers/topics/oauth2

## Planning Position
The most important project risk is not Raycast scaffolding. It is whether the extension can reliably cause and confirm the user's actual Discord mute/deafen state without misleading the user.

The implementation should therefore start with feasibility and only then move into extension scaffolding. If Phase 1 cannot prove at least one reliable control path and one acceptable confirmation strategy, the MVP should be revised before full implementation.

## Phase Index

| Phase | File | Main Outcome |
| --- | --- | --- |
| 1 | `phase-01-feasibility-and-technical-decisions.md` | Prove or reject viable control and confirmation mechanisms |
| 2 | `phase-02-extension-foundation.md` | Create Raycast extension skeleton, commands, types, and module boundaries |
| 3 | `phase-03-status-and-capability-detection.md` | Build status checks and availability model |
| 4 | `phase-04-shortcut-control-path.md` | Implement the primary shortcut-based control path |
| 5 | `phase-05-ui-automation-fallback.md` | Implement the Accessibility/UI automation fallback path |
| 6 | `phase-06-confirmation-and-user-feedback.md` | Finalize confirmation rules and user-facing messages |
| 7 | `phase-07-testing-and-diagnostics.md` | Add automated coverage and local diagnostics |
| 8 | `phase-08-manual-validation-and-release-readiness.md` | Complete real Discord validation and release readiness |

## Recommended Execution Order
Run the phases sequentially. Do not start Phase 4 or Phase 5 before Phase 1 decides which mechanisms are allowed for MVP use.

If a phase produces a blocking finding, update the requirements before continuing. The product rules are intentionally strict: the extension must not imply that mute or deafen changed unless the implementation has enough evidence to support that claim.

## Cross-Phase Definition Of Done
- The extension remains local-only unless requirements are explicitly changed.
- The command surface remains exactly three commands for MVP: Toggle Mute, Toggle Deafen, Check Voice Control Status.
- Every expected operational outcome maps to a typed result, stable reason code, and user-facing message.
- Automation details remain behind infrastructure adapters.
- A failed, unavailable, or unconfirmed action never uses success wording.
- Automated tests cover domain decisions and result mapping.
- Manual real-world testing against Discord on macOS is treated as a release gate.
