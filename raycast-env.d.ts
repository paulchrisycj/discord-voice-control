/// <reference types="@raycast/api">

/* 🚧 🚧 🚧
 * This file is auto-generated from the extension's manifest.
 * Do not modify manually. Instead, update the `package.json` file.
 * 🚧 🚧 🚧 */

/* eslint-disable @typescript-eslint/ban-types */

type ExtensionPreferences = {
  /** Mute Shortcut - Discord in-app keybind for Toggle Mute. Must match your Discord keybind. Format: cmd+shift+m. */
  "muteShortcut": string,
  /** Deafen Shortcut - Discord in-app keybind for Toggle Deafen. Must match your Discord keybind. Format: cmd+shift+d. */
  "deafenShortcut": string,
  /** Diagnostics - Write sanitized, local-only diagnostic logs to the extension support folder. No content or secrets are logged. Off by default. */
  "diagnosticLogging": boolean
}

/** Preferences accessible in all the extension's commands */
declare type Preferences = ExtensionPreferences

declare namespace Preferences {
  /** Preferences accessible in the `toggle-mute` command */
  export type ToggleMute = ExtensionPreferences & {}
  /** Preferences accessible in the `toggle-deafen` command */
  export type ToggleDeafen = ExtensionPreferences & {}
  /** Preferences accessible in the `check-voice-control-status` command */
  export type CheckVoiceControlStatus = ExtensionPreferences & {}
}

declare namespace Arguments {
  /** Arguments passed to the `toggle-mute` command */
  export type ToggleMute = {}
  /** Arguments passed to the `toggle-deafen` command */
  export type ToggleDeafen = {}
  /** Arguments passed to the `check-voice-control-status` command */
  export type CheckVoiceControlStatus = {}
}

