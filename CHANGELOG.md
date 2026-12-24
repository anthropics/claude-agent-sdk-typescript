# Changelog

## 0.3.358

- Updated to parity with Claude Code v2.1.358

## 0.3.357

- Updated to parity with Claude Code v2.1.357

## 0.3.356

- Updated to parity with Claude Code v2.1.356

## 0.3.355

- Updated to parity with Claude Code v2.1.355

## 0.3.354

- Added `stoppedByMessage` to Grep and Glob output when a new message stops the search; `timedOut` is now also true for an interrupted search
- Fixed structured output reporting success when the content filter stopped the reply (regression in 0.3.353)
- Fixed `query()` ending before a background subagent that had just been woken could report, which lost its answer
- Fixed `query()` with a string prompt stopping background subagents and workflows after 10 minutes while a scheduled wakeup was pending (queries with `hooks` or SDK MCP servers keep that limit)
- Fixed `outputFormat` returning no `structured_output` when `agent` names an agent with a `tools` list
- Fixed `forkSession` dropping skill instructions and the active `/goal` when `upToMessageId` is the output of `/compact`
- Fixed prompt cache misses caused by a chart hint in the system prompt that came and went between restarts
- Fixed `promptSuggestions` requesting the previous reply's suggestion again after an interrupted turn
- Fixed `/fast on` after `setModel()` reporting a model switch but staying on the picked model at standard speed
- Fixed `@`-mentions and `ultrathink` being ignored in all but the last of several queued messages when one of them was sent as content blocks, for example with an image
- Reverted letting `SubagentStop` hooks block structured output or read it in `last_assistant_message` (added in 0.3.353); use a `PreToolUse` hook on `StructuredOutput`
- Changed sessions on Google Cloud's Agent Platform that pass `fastMode` in `settings` to run fast on Opus 5.6, the new default, and bill at the fast mode price
- Changed `persistSession: false` to remove a background task's `output_file` when the Claude Code process exits normally; read the file before the session ends
- Updated to parity with Claude Code v2.1.354

## 0.3.353

- Added an optional `openBlockers` field to the TaskUpdate tool's `tool_use_result`: with agent teams on, the IDs of unfinished tasks that block the task it assigned or started
- Added `tool_use_result` to the result of a subagent that another subagent started
- Fixed `result` being empty when a reply switched to a fallback model partway through
- Fixed every turn failing with a 400 error when `systemPrompt` or the main agent's `prompt` was only whitespace
- Fixed MCP tool calls to HTTP servers failing when only the server's notification stream had dropped
- Fixed `setMcpServers()` leaving an SDK MCP server's old tools after it was removed and added again while servers were still connecting, and an `alwaysLoad` server's tools after it was removed
- Fixed Claude being told that the user refused its tool calls when a `PreToolUse` callback couldn't run because the app had closed Claude Code's input
- Fixed a prompt sent after a `PreToolUse` hook deferred a new tool call telling Claude that the result was missing; the call now gets a `tool_result` saying it wasn't run
- Fixed `SubagentStop` hooks being unable to block a subagent that reports through `SubagentHandback` (up to `CLAUDE_CODE_STOP_HOOK_BLOCK_CAP` times); `last_assistant_message` now holds that report
- Fixed `interrupt()` not ending a running Bash command after a message had interrupted the turn, or an MCP tool call that waits for its server to restart
- Fixed the `anthropic-user-profile-id` custom header having no effect on Amazon Bedrock for Sonnet 4.5, Opus 4.5 and Opus 4.6
- Fixed `resolveSettings()` listing project settings that Claude Code ignores as if they were in effect
- Changed `auto` permission mode to show Claude the block rules from settings and `disallowedTools` patterns, on every provider, so it runs into them less often
- Updated to parity with Claude Code v2.1.353

## 0.3.352

- Added `code: 'SESSION_NOT_FOUND'` to the errors that `renameSession()`, `tagSession()` and `deleteSession()` throw for a session that was not found
- Added `id` to each category in `/context`'s structured usage, so a host can find a row without matching its display name
- Added fast mode on Claude Models on Google Cloud (Anthropic managed): sessions that pass `fastMode` in `settings` now run fast at the fast mode price; on Fable, only if they start or resume on it
- Fixed `result` holding only the last text block of Claude's final reply, or nothing when the reply ended in thinking
- Fixed resumed sessions losing their earlier conversation, for example after an empty message or a background job's report
- Fixed turns failing with "This model does not support assistant message prefill" when a user message with `content: []` followed a reply; it is now sent as "(no content)", like an empty string
- Fixed background subagents not resuming after their command or Monitor finished until the main conversation's first turn ended
- Fixed subagents being told the user refused their tool calls when Claude stopped them with `TaskStop` or the system stopped them, such as when the `maxBudgetUsd` limit was reached
- Fixed hosts that end the Claude Code process right after its first control response signing the user out when a login token refresh was still in progress
- Changed `setMcpServers()` to refuse an MCP server whose `type` is empty or null, with a clear error
- Changed `/code-review`, on Opus 5.5 and Fable below max effort, to look for missed bugs and hide minor findings; `--include-nits` or `--include-pre-existing` shows them
- Changed `subscriptionType` in the account info to "Claude subscription", instead of "Claude API", for a subscription login whose plan is unknown
- Updated to parity with Claude Code v2.1.352

## 0.3.351

- Updated to parity with Claude Code v2.1.351

## 0.3.350

- Updated to parity with Claude Code v2.1.350

## 0.3.349

- Fixed `setMcpServers()` ending the session or reporting an internal error for a server with an invalid `command`, `args` or remote `url`; that server now gets a clear entry in `errors`
- Fixed `setMcpServers()` failing to start a stdio MCP server whose config leaves out `args`
- Fixed `forkSession()` copies losing earlier messages after a very long message
- Fixed sessions resumed with the `forkSession` option taking over the original session's `/goal` while the original was still open in another process; the copy now leaves the goal with the original
- Fixed a skill with `context: fork` returning "Skill execution completed" or "Command completed" in place of its last text when a tool call, a hook or an empty reply ended its run
- Fixed an `interrupt()` made just before `close()` at session start being dropped with `mcpServers`, `settingsDelivery: 'initialize'` or an `onFailure: 'block'` hook
- Fixed `readMcpResource()` leaving out the `_meta.ui` that a server declares only in `resources/list`
- Fixed sandboxed Monitor tool commands always needing permission when `sandbox.autoAllowBashIfSandboxed` is on. They now follow Bash's permission rules, and can still ask in a few cases
- Changed `query()`, `startup()` and `prewarm()` to copy the options a session is sent, such as `mcpServers`, `agents`, settings and tool lists: later changes to those objects are not sent
- Changed `query()` to start no Claude Code process when `options.abortController` is already aborted; the query fails with the usual `AbortError`
- Changed a session that the SDK refuses, as when Claude Code is too old, to stop its process at once on macOS and Linux, and to abort `SpawnOptions.signal`
- Changed sessions with `CLAUDE_CONFIG_DIR` set and `settingSources` without `'user'` to refuse messages from another config directory's sessions, unless `settings` has `crossSessionInbound: 'accept'`
- Changed a tool call that a `PreToolUse` hook defers to be refused if a non-streamed response, as after a failed stream, holds other calls too; Claude is told to retry it alone
- Changed commands that start with a long `sleep` to run instead of being blocked, and to move to the background at their timeout instead of being stopped
- Changed `promptSuggestions` to send fewer suggestions after 8 turns in a row with no action by the user. To get one after each turn, set `CLAUDE_CODE_ENABLE_PROMPT_SUGGESTION=true`
- Changed AskUserQuestion answers marked `replied_in_chat`: Claude is told to wait for the user's message, and auto mode ignores the picks made on the card until it arrives
- Updated to parity with Claude Code v2.1.349

## 0.3.348

- Added `attachments` to `UserPromptSubmitHookInput`: the images and documents sent with the prompt, with a file path for each image
- Added a `usage_limit` field (`rate_limit_type`, `resets_at`) to `SDKAPIRetryMessage`, sent while unattended retry mode (`CLAUDE_CODE_RETRY_WATCHDOG`) waits for a usage limit to reset
- Fixed `includePartialMessages` sending an interrupted reply's `message_stop` only after the interrupt notice
- Fixed the `anthropic-user-profile-id` custom header having no effect on Amazon Bedrock: the ID now goes in the request body, for models that accept it
- Changed auto mode to check an MCP tool that `toolAliases` puts in place of `Bash` in the same way as it checks `Bash`
- Changed AskUserQuestion answers marked `replied_in_chat` to wait up to 10 seconds for the user's message before Claude responds
- Updated to parity with Claude Code v2.1.348

## 0.3.347

- Added `skippedForFailedBackup` to the `rewindFiles()` result, also on dry runs: how many files it left alone because a backup had failed
- Added `task_id` to the `get_task_output` control response, so that clients sharing a session can tell which task a reply is for
- Added MCP tasks for subagents, and on Bedrock, Vertex and Foundry or with telemetry off, in sessions with `CLAUDE_AUTO_BACKGROUND_TASKS=1` and streaming input
- Fixed `getSessionMessages()` leaving out a session's later turns after a question or permission prompt that was left unanswered
- Fixed plugins in the user's `enabledPlugins` settings missing from pre-started sessions when they weren't installed on the machine
- Fixed `renameSession()` and `tagSession()` on a running session being undone when a large message or tool result followed
- Fixed a firewall's or proxy's 403 starting with "Failed to authenticate"; `error` is still `authentication_failed`
- Fixed `/model` not switching back to the session's first model after `setModel()` had changed it
- Fixed auto mode not seeing a user's message when the app put a note in front of it
- Fixed slash commands that a mod hides with `command.describe` still being listed in the init message and by `supportedCommands()`
- Changed (breaking) read-only or `acceptEdits` Bash commands with `$`, brackets, comments, assignments, newlines or non-ASCII letters to go to `canUseTool`; `dontAsk` or no callback denies them
- Changed `rewindFiles()` to leave a file whose backup failed, and files created since, as they are; both count in `skippedLinks` and not in a dry run's `filesChanged`
- Changed a claimed `prewarm()` session to deliver messages from other sessions after its first turn begins, not ahead of its prompt
- Changed the SDK to ignore a last line of Claude Code's output that has no newline; a custom `spawnClaudeCodeProcess` must end every line with one
- Changed `credential_expires_at` on result messages to also cover an Enterprise Admin Console sign-in: it gives the earlier of that sign-in's end and the login's
- Changed `/code-review`'s findings list: it no longer says Important or uses emoji. Treat a finding as important unless it's labeled Nit, Pre-existing or Ungraded
- Updated the `classifierContext` description: the API's own auto mode check doesn't receive it, so send a person's typed words as a user message
- Removed the `SendFeedbackInput` and `SendFeedbackOutput` types: the `SendFeedback` tool that they described is gone
- Updated to parity with Claude Code v2.1.347

## 0.3.346

- Added `sandbox.allowNewRepositories` to the `Settings` type: on macOS, it lets sandboxed commands clone or create git repositories in the working directory
- Added an optional `part` field (`firstCell`, `totalCells`) to the Read tool's notebook output, set when `cells` holds only some of the notebook
- Added an optional `notText` field to the Read tool's file output, which says why Edit and Write would refuse the file
- Fixed shell commands with a `timeout` over `BASH_MAX_TIMEOUT_MS` being stopped early after they moved to the background
- Fixed skills with `context: fork` reporting only success when their agent hit `maxTurns` or wasn't loaded
- Fixed MCP tools not updating when a server sends `tools/list_changed` without declaring `tools.listChanged`
- Fixed `sessionStore` resume failing on macOS and Linux once the login expired, and on macOS not finding a Keychain login when `CLAUDE_CONFIG_DIR` is set
- Fixed `SpareProcess.claim()` failing as busy when another session had sent a message to the `prewarm()` process
- Changed prompt streams and `Query.streamInput()` to refuse control messages with a `TypeError`, which ends a `query()`; `update_environment_variables` items are skipped with a process warning
- Changed the `sandbox` option: an inline `settings` `filesystem.disabled: true` no longer applies if the option lists any `credentials.files`; set it in the option instead
- Changed the order of `supportedCommands()` and of `slash_commands` in the init message: among Claude Code's own commands, the most used, such as `/compact`, now come first
- Updated to parity with Claude Code v2.1.346

## 0.3.345

- Added `settingsDelivery: 'initialize'`, which sends inline `settings` and `sandbox` to Claude Code once it has started, and not on its command line; needs Claude Code 2.1.327 or newer
- Added `@anthropic-ai/claude-agent-sdk/testing` (alpha), which exports `runSessionStoreConformance` for testing a `SessionStore` adapter in any test runner
- Added optional `model` and `context_window` fields to `BaseHookInput`
- Added `permissions.webFetchAllowRulesSkipAsk` and `sandbox.allowManagedExcludedCommandsOnly` to the `Settings` type
- Fixed `setModel()` being ignored for a whole turn when it arrived just as the turn started
- Fixed the browser SDK's event stream dropping background-task progress that the server sends without storing it
- Changed tool calls written after `AskUserQuestion` in the same reply: those that have not started get a skipped result once it is answered, and only read-only tools start before
- Changed the `sandbox` option: an inline `settings` `allowRead` inside the option's `denyRead` no longer applies; list it in the option's `allowRead` instead
- Deprecated leaving `settingsDelivery` unset: a future release defaults to `'initialize'`; apps on an older Claude Code must update or set `'argv'`
- Deprecated passing `assistant` or `compact_boundary` messages to a `query()` prompt stream or `streamInput()`: they now warn, and a later release will refuse them. Use `resume` to continue a chat
- Updated to parity with Claude Code v2.1.345

## 0.3.344

- Updated to parity with Claude Code v2.1.344

## 0.3.343

- Updated to parity with Claude Code v2.1.343

## 0.3.342

- Updated to parity with Claude Code v2.1.342

## 0.3.341

- Added the `customHeadersHelper` setting: a command that prints HTTP headers as JSON, which are added to model requests and to requests to a Claude apps gateway
- Added a warning when the sandbox is turned on but can't start on Linux or WSL: a message in the conversation with `stream-json` output, and a line on stderr otherwise
- Added a line on stderr when a marketplace or plugin from managed settings can't be installed; apps that merge stderr into stdout will see it
- Fixed one invalid definition in the `agents` option silently dropping every agent; valid agents now load, and a warning lists the problems
- Fixed `resumeSessionAt` with `forkSession` failing for a message from before a compaction
- Changed `plugin_errors` in the init message to also list managed plugins that are missing because they or their marketplace weren't installed, so a check on it can newly fail
- Updated to parity with Claude Code v2.1.341

## 0.3.340

- Added `lockedEffortLevel` to the `Settings` type: a managed setting for an effort level that people can't change
- Added `CLAUDE_CODE_ENABLE_BG_SHELL_PRESSURE_REAP`: with it set, an idle headless session stops its background commands when memory runs critically low
- Fixed forked sessions telling Claude that background tasks still running in the original session had stopped
- Changed the `acceptEdits` permission mode to no longer cover `mv`: it goes to `canUseTool` unless a rule such as `Bash(mv *)` allows it
- Deprecated the peer dependency `@modelcontextprotocol/sdk` (MCP SDK v1): a 0.3.x release, 7 days or more after this one, replaces it with `@modelcontextprotocol/server` `^2.3.0` (MCP SDK v2)
- Deprecated imports from `@modelcontextprotocol/sdk` in an app that does not declare it: add it to your own dependencies now, because the release with the v2 peer removes it
- Deprecated the MCP SDK v1 server in `createSdkMcpServer().instance`: the release with the v2 peer makes it v2, with a new type. `createSdkMcpServer({ name, tools })` and `tool()` keep their arguments
- Updated to parity with Claude Code v2.1.340

## 0.3.339

- Added the `askWhenAutoModeCannotCheck` option: where auto mode's safety check isn't available, actions go to `canUseTool` instead of being refused. Set it only if a person answers
- Fixed a reply's partly streamed text being lost when the connection broke off and no retry finished it; the text is now kept as an assistant message marked `aborted: true`
- Fixed apps started inside a local Desktop Code session waiting on a background status request after each turn
- Removed the unused `ClaudeDesignInput` and `ClaudeDesignOutput` types from `sdk-tools.d.ts`
- Updated to parity with Claude Code v2.1.339

## 0.3.338

- Updated to parity with Claude Code v2.1.338

## 0.3.337

- Added `reason: "unfinished_at_resume"` and `task_type` to the `task_notification` message that closes a task left unfinished by an earlier process
- Added `api-request-route` entries to transcripts and session stores, naming the API provider a conversation may have used; `forkSession` copies them
- Added `auto_mode_unchecked` to `permission_denials` entries for actions auto mode could not check
- Fixed `--replay-user-messages` never echoing a message whose turn was interrupted by a follow-up before any output
- Changed the error of a failed `rewindFiles()` to hold the reason alone, without "Failed to rewind: " in front
- Changed auto mode to read a message sent with `origin: { kind: 'human' }` together with the question from Claude that it answers; set it only on text that a person typed
- Changed a run with an action that auto mode could not check to end with `is_error: true` and throw; `CLAUDE_CODE_DISABLE_UNCHECKED_ACTIONS_ERROR=1` opts out
- Updated to parity with Claude Code v2.1.337

## 0.3.336

- Added `config` to `PermissionDecisionClassification`, so a host can report a permission answer that it made without asking anyone
- Fixed SDK-hosted Remote Control sessions losing messages and tool results when an upload was rejected: it is now sent again in smaller parts, leaving out oversized content
- Fixed `query()` throwing only an exit code, without the error's text, when a background agent reported back after a failed turn
- Updated to parity with Claude Code v2.1.336

## 0.3.335

- Added the `Interrupt` hook event and `InterruptHookInput` type
- Added `utilization_precise` to the `get_usage` response's rate-limit windows and `model_scoped` rows: the same percentage to one decimal place, when the server sends it
- Changed the Agent tool's `tool_use_result` so `content` no longer opens with the list of tools a subagent called
- Changed Read's PDF page results: read the images from `tool_result`, or in a `PostToolUse` hook the call waits for, not from `file.outputDir` afterwards
- Updated to parity with Claude Code v2.1.335

## 0.3.334

- Added `duration_ms` to `task_notification` for shell commands: how long the command ran
- Added `consumer_terms_review_in_terminal` and `consumer_terms_accept_on_web` to `startup_failure_reason`, for a start that ends because the updated Consumer Terms wait for an answer
- Added `old_cell_type` to `NotebookEdit` tool results for `replace` and `delete` operations
- Added `tool_use_result` to a subagent's PushNotification result message, and to its WebFetch result message when the fetch got no page
- Added `resume_target_not_found` to `startup_failure_reason`, for the result Claude Code writes when `--resume` finds no conversation to load
- Fixed `SYSTEM_PROMPT_DYNAMIC_BOUNDARY` being ignored on Bedrock, Agent Platform, Foundry, gateways or with experimental betas off: the text above it gets a cache breakpoint. The text sent is unchanged
- Fixed the browser SDK's WebSocket transport leaving a pending write and a connection behind when closed or aborted before it connected
- Fixed a tool call to an in-process MCP server ending early when the server sent a request of its own with the same id
- Changed auto-compact's per-model default to near 400K on most current 1M models (rolling out; on now with third-party providers); to keep 1M, set a model's `autoCompactWindow` under `modelSettings`
- Changed `SlashCommand` rows in `commands` lists: a command whose display name runs another command (no row if it is hidden) or can't be sent as a slash command is now listed under its own name
- Updated to parity with Claude Code v2.1.334

## 0.3.333

- **Breaking:** Changed the `mcpServersDelivery` default to `'initialize'`: apps that start their own Claude Code older than 2.1.326 with stdio, HTTP or SSE `mcpServers` must update it or set `'argv'`
- Added `description` to `tool_progress` heartbeat messages of Bash, PowerShell, Agent and Monitor calls, so a host that connects mid-call can say what is running
- Added optional `gitOperation.pr.changed` to Bash and PowerShell results: `false` when gh reported that it had nothing to do
- Fixed `getSubagentMessages()` dropping tool calls and results when a subagent ran several tools in parallel
- Fixed `getSessionMessages` hanging forever on transcripts over 2 GiB, and `getSubagentMessages` and `forkSession` on Bun
- Fixed hosts not being told when some permission rules in their answer could not be saved to their settings file
- Updated to parity with Claude Code v2.1.333

## 0.3.332

- Added `tool_result_meta[].rewritten_by_plugin`, set when a mod's `session.append` hook changed a tool result
- Added the `PreSkillShellCommand` hook event with its input and output types
- Fixed auto mode missing mid-turn user messages where feature flags aren't fetched, as on clouds or with telemetry off, from Opus 4.8 on. They count as the user's: mark other text `isSynthetic: true`
- Changed `Query.setPermissionMode()` to resolve with `{ mode }`, the mode now in effect, or `undefined`; code that holds its promise as `Promise<void>` no longer compiles
- Updated to parity with Claude Code v2.1.332

## 0.3.331

- Added `sideload_flags_disabled` to `startup_failure_reason`, for a start that managed `disableSideloadFlags` refuses over a flag or launch option
- Added `processing_at` to `getCcrEvent()`, and fixed browser SDK `sse` queries dropping the server's queued notices
- Fixed the browser SDK ignoring `Retry-After` when a session's event stream is refused
- Fixed the Edit and Write tool results not reporting that `canUseTool` changed the text through `updatedInput`
- Fixed `listSessions()` without a limit opening every transcript at once, which could leave sessions out when the open-file limit was reached
- Changed `rewindFiles()` to refuse under a managed `fileCheckpointingEnabled: false`, and fixed it deleting files after a restore had failed
- Changed `task_notification.output_file` to name a foreground subagent's output file, as it already does for background subagents
- Updated to parity with Claude Code v2.1.331

## 0.3.330

- Added a `system/informational` warning, tagged `settings_not_in_effect`, when `settings` or a user, project or local settings file fails validation and is not in effect
- Fixed Claude still waiting for a background agent that `stopTask()` stopped just as it finished
- Fixed variables that a `SessionStart` hook writes to `CLAUDE_ENV_FILE` not reaching the Bash tool with the `continue` option
- Fixed Google Cloud's Agent Platform sessions ignoring `fastMode` in `settings` when the model comes from `ANTHROPIC_MODEL` or a settings file; such sessions now bill at the fast mode price
- Fixed the initialize response's `fast_mode_state` describing the default model instead of the model the session runs
- Fixed a lost or swapped tool result from an SDK MCP server when a call overlapped a reconnect; while an earlier request is unanswered, a new one can carry an `id` of 1,048,576 or more
- Changed the TypeScript SDK's `query()` to fail with an error when `settings` is a JSON string that doesn't parse
- Updated to parity with Claude Code v2.1.330

## 0.3.329

- Added a `system/informational` warning, tagged `managed_hooks_not_loaded`, when hooks in managed settings fail to load
- Added `permissions.workingDirectoriesExclude` to the `Settings` type: paths, read only from `--settings` and settings the host sends, that the working-directory read and write blocks treat as outside
- Fixed sessions bound with `SpareProcess.claim()` ignoring `autoCompactWindow` from the folder's settings or the claim's `settings`
- Fixed retained memory when an in-process MCP server does not answer its start-up handshake
- Fixed memory growth in long sessions that use `--replay-user-messages`: the SDK no longer keeps echoes of its own tool results and permission answers
- Fixed an MCP server that a plugin started at launch staying connected after the plugin was disabled or uninstalled and `reload_plugins` ran, in headless and SDK sessions
- Fixed `rewind_conversation` removing history under a message sent right after a model change: the request is now refused with "commands queued", and callers can send it again
- Improved memory use of idle SDK sessions: after 30 seconds idle, large tool result data that no model request reads is released, except while Remote Control is on
- Changed the error when the macOS Keychain can't save a refreshed login: `error` is now `invalid_request`, not `authentication_failed`, and `api_error_status` is `null`, not 401
- Updated to parity with Claude Code v2.1.329

## 0.3.328

- Added `onFailure` to `mcp_tool` hooks in the `Settings` type: with `"block"`, a hook whose call fails blocks the action it guards
- Added `CLAUDE_CODE_DISABLE_DEFERRED_TOOL_RESUME`: set it in the `env` option to stop `resume` and `continue` from running a tool call that a hook deferred; settings can't set it
- Added support for the policy plugin's `allowManagedModsOnly` option in host-supplied `managedSettings`; an admin's managed settings still win
- Fixed the `agent` option: an inline definition in `agents` now wins over a user, project, plugin or built-in agent of the same name for model, prompt and hooks
- Fixed the `agent` option: an agent from an agents directory now keeps its system prompt when `systemPrompt` is not set
- Fixed the model saying background agents were still running after an SDK interrupt had stopped them
- Changed subagents to wait for their own subagents by default when `CLAUDE_CODE_FORK_SUBAGENT=0` is set
- Changed a shell command rewritten by a `PermissionRequest` hook: the rewrite's own permission check now decides the sandbox, so a sandbox-excluded rewrite runs outside it; `canUseTool` is unchanged
- Changed `resolveSettings()` on Windows to re-read registry policy every 6 hours while none is set (was 30 minutes)
- Updated to parity with Claude Code v2.1.328

## 0.3.327

- Breaking: Changed `query()`, `startup()` and `prewarm()` to refuse options that can't be sent to Claude Code, such as an agent with a circular or BigInt field. Fix the named option.
- Breaking: Changed hook options to require arrays: a hook event's value and a matcher's `hooks`. A Set, generator, plain object, `true` or number is now refused.
- Fixed `task_started` sending Claude Code's own text, such as a task notification, as `prompt` when a background subagent is woken; such an event now has no `prompt`
- Fixed Claude reporting a background agent as still running when its permission request had waited on `canUseTool` for 30 seconds or more
- Reverted 0.3.326's fix for a tool result from an SDK MCP server being lost, or delivered to another call, after a reconnect
- Changed the JSON-RPC `id` of requests to an SDK MCP server back from a string to a number
- Changed background retries for most MCP servers on other machines, reached by hostname over https, to go on for about a day after a drop, up from at most about 27 minutes
- Deprecated `createSdkMcpServer()` servers in an agent's `mcpServers`: ignored with a warning, and other options apply. Move them to top-level `mcpServers`, which gives the main session their tools.
- Updated to parity with Claude Code v2.1.327

## 0.3.326

- Added `mcpServersDelivery: 'initialize'`: sends `mcpServers` in the initialize request instead of on Claude Code's command line; needs the bundled Claude Code or newer
- Added `getSessionInfo()` to the `/core` entry
- Added `message_uuid` to `cancel_async_message` responses, naming the dropped message
- Added a warning on stderr and as a `system/informational` message when a tool list has an entry that doesn't look like a complete rule
- Added a `system/informational` warning, tagged `managed_mcp_arrived`, when an administrator's `managed-mcp.json` arrives during a session and your own MCP servers stop loading
- Fixed a tool call in a running turn reconnecting to an MCP server just removed with `setMcpServers()`, or reporting that it needs authentication; the call is now refused
- Fixed `resumeSessionAt` failing on an empty reply, and a resumed session losing recent turns after a crash when the previous turn ended with one
- Fixed a tool result from an SDK MCP server being lost, or delivered to another call, when a long call overlapped a reconnect of the SDK MCP servers
- Fixed a hook request that arrives while the SDK is still starting up being refused instead of answered
- Improved how secrets are masked in the `description` passed to `canUseTool`; `input` itself is unchanged
- Improved the first turn after `SpareProcess.claim()`: it no longer waits up to 500 ms for the stdio MCP servers the claim starts, where tool search loads their tools on demand
- Changed the JSON-RPC `id` of requests to an SDK MCP server from a number to a string
- Changed `rewindFiles()` on macOS, Linux and WSL to leave some files untouched when the sandbox is on, and report them as skipped
- Changed the `register_repo_root` control request to refuse some folders it used to accept
- Deprecated sending `mcpServers` on Claude Code's command line (today's default, `'argv'`): a future release defaults to `'initialize'`; apps running an older Claude Code must update it or set `'argv'`
- Updated to parity with Claude Code v2.1.326

## 0.3.325

- Added `archiveSession()` and `unarchiveSession()`, and an `archived` field on the sessions that `listSessions()` and `getSessionInfo()` return
- Added `refuseIfBusy` to `Query.reloadPlugins()` so a host can have a reload refused while the session is busy
- Added `managed_lock` to `plugin_errors` entries on `system/init`, naming the managed `enabledPlugins` entry that dropped a plugin copy
- Added a `system/informational` warning, tagged `hook_no_verdict`, when a `PreToolUse` hook can't run or answer, or times out, without refusing its tool call
- Added `invalid_config_file` to the `config_file_invalid` startup failure result: the broken config file's path and its backup's path as fields
- Fixed deny rules (`disallowedTools`, `permissions.deny`, `always_deny`) that name an in-process SDK MCP tool or its server, or match it with a glob, leaving it in Claude's tool list and `system/init`
- Fixed `supportedEffortLevels` in model info listing effort levels above the organization's effort cap or the `maxEffortLevel` setting
- Changed the `sandbox` option: sandboxed Bash commands are no longer auto-approved unless `autoAllowBashIfSandboxed: true` is set
- Changed read-only git commands in a repository that isn't the working directory's, an additional directory's or a trusted one to go through the permission flow instead of being auto-approved
- Changed `applyFlagSettings()` to reject when a value would make Claude Code discard its settings layer, applying nothing and keeping settings from earlier calls
- Changed `suggestions` on `canUseTool` for Bash and Monitor: a list of rules alone is sent only when saving it would allow that command
- Changed the `ProposeSkillsInput` type: a proposal can carry `edits`, and `skillMd` is optional
- Updated to parity with Claude Code v2.1.325

## 0.3.324

- Updated to parity with Claude Code v2.1.324

## 0.3.323

- Added `machinePolicy.didNotLoad` (alpha) to `resolveSettings()`'s result, which tells a host when a machine policy source may be there and did not load
- Added `matchDeniedModels()` (alpha), which tells a host which models a `deniedModels` list blocks, by Claude Code's own entry rules
- Added the periodic `tool_progress` heartbeat while a turn waits on long-running hooks; `tool_name` is the hook event, `tool_use_id` begins `hook-`, `parent_tool_use_id` may name no tool call
- Added `CLAUDE_CODE_DISABLE_AGENT_PROGRESS_SUMMARIES`: set to `1` to turn off subagent progress summaries even when `agentProgressSummaries` is `true` (available since 0.3.318)
- Added `tool_use_result` to a subagent's WebSearch result message when the search did not run or found nothing
- Fixed progress notifications from SDK MCP servers being dropped for tool calls that were still running when the set of SDK MCP servers changed
- Fixed `resolveSettings()` keeping its first reading of a macOS MDM profile or Windows registry policy for the life of the process: it now re-reads after 30 minutes, and sooner after a read that failed
- Fixed `forkSession()` with `upToMessageId`: forking at a compaction summary no longer brings back the messages kept after it, and forking at a compaction boundary keeps the conversation before it
- Fixed `getSessionMessages` leaving out a queued prompt that directly follows a compaction summary
- Fixed `canUseTool` suggestions including a Bash allow rule for commands that write to sensitive paths such as `.git` or `.claude`, where the rule did not stop the next request
- Fixed most `initialize` options, such as agents and skills, being ignored when a `SessionStart` hook supplied the first message
- Fixed an MCP server removed and re-added with `setMcpServers()` staying `needs-auth` with no tools when a tool call had tried to reach it in between
- Fixed `init.plugin_errors` omitting a plugin that only project settings enable but that isn't installed; it now reports it as not installed, with the install command
- Changed `init.plugin_errors` to also list load errors of plugins that managed settings enable; a check on it can trip before the background install ends (`CLAUDE_CODE_SYNC_PLUGIN_INSTALL=1` waits)
- Changed `supersedes` on assistant messages to also be sent after a response whose tool call could not be parsed
- Changed what happens when a tool's permission check fails with an error after a `PreToolUse` hook allowed the call: it now goes to `canUseTool`, or is refused when there is no callback
- Updated to parity with Claude Code v2.1.323

## 0.3.322

- Updated to parity with Claude Code v2.1.322

## 0.3.321

- Fixed `canUseTool` getting the app's own PreToolUse hook reason in `decisionReason` when another hook also asked
- Fixed a PreToolUse hook's `ask` being lost when another hook's `defer` finished first and could not be honored
- Fixed every hook being dropped when one event in the `hooks` option is set to `undefined`
- Fixed `WarmQuery.query()` with a string prompt hanging after `startup()` with `resume` when the resumed session finished a turn of its own before the prompt was sent
- Fixed `setMcpServers` closing a folder's `.mcp.json` or local-scope MCP server when passed an in-process server of the same name, in sessions bound with `SpareProcess.claim()`
- Fixed `reloadSkills()`, `reloadPlugins()` and `system/init` dropping project skills, commands or agents that a worktree lacks after Claude entered it
- Fixed sessions hanging on save, and `importSessionToStore()` never rejecting, when memory ran out while a transcript was being read
- Improved `resume` and `continue` on the bundled Claude Code binary: `initialize` is read during boot, so start-up work is less likely to run before your hooks are registered
- Changed queued subagent reports in auto mode to share one model call: each keeps its own message and result, and all but the last end in an empty `result` with `num_turns: 0`
- Changed an SDK MCP server named `claude-in-chrome` to follow the organization's Claude in Chrome policy: where the policy denies it, the server is not connected
- Updated to parity with Claude Code v2.1.321

## 0.3.320

- Updated to parity with Claude Code v2.1.320

## 0.3.319

- Added MCP task support in SDK sessions (not on Bedrock, Vertex or Foundry): with `CLAUDE_AUTO_BACKGROUND_TASKS=1` and streaming input, an MCP task runs in the background with `task_type` `"mcp_task"`
- Fixed the OpenTelemetry `claude_code.session.count` metric counting `prewarm()` processes that were never claimed; a pre-started process now counts once, when `SpareProcess.claim()` succeeds
- Fixed `session_writes_lost` listing the wrong session in `transcript_session_ids` after `/clear` in a session resumed from a transcript file outside the projects folder
- Improved `deleteSession()` to reject with `ENOTEMPTY` if the session's folder could not be fully deleted
- Changed `session_writes_lost` to be sent only when the CLI exits 0; a run that ends on an error result now gets only the stderr line
- Updated to parity with Claude Code v2.1.319

## 0.3.318

- Added an optional `credential_expires_at` field to result messages: when the stored claude.ai sign-in in use ends
- Added the `config_file_invalid` startup failure reason, reported when a configuration file read at startup isn't valid JSON
- Fixed the interrupt response missing a message held behind a model change: it is now listed, cancelled with `cancel_queued`, and stopped at start-up as a queued message is
- Changed `agentProgressSummaries`: while the subagent waits for a response on a likely-cold prompt cache, a summary can wait up to 5 minutes, and is not sent if the subagent ends first
- Changed `status` in `PushNotificationInput` to optional
- Updated to parity with Claude Code v2.1.318

## 0.3.317

- Added `onFailure` to hook matchers: with `"block"`, a hook that throws or returns invalid output blocks the action
- Added a warning message in the stream when a hook callback fails
- Added a `session_writes_lost` system message, sent after the last result when a full disk or disk quota kept the CLI from saving the session transcript or ~/.claude.json
- Added `initialize_not_first` to `startup_failure_reason`, for a `--await-initialize` launch whose first stdin line is not the initialize request
- Added `task.description` to the TaskCreate tool's `tool_use_result`: the description the task was created with
- Added `lossy` to `readFile()` utf-8 answers: `true` when decoding replaced bytes that are not valid UTF-8
- Removed the `file_unchanged` variant of `FileReadOutput` in `sdk-tools.d.ts`; a repeated Read now returns the file content
- Fixed `setMcpServers` closing a folder's `.mcp.json` and local-scope MCP servers in sessions started with `prewarm()` and bound with `SpareProcess.claim()`
- Updated to parity with Claude Code v2.1.317

## 0.3.316

- Added `permissions.blockReadsExemptPaths` to the `Settings` type: paths, read only from `--settings` and settings the host sends, that `blockReadsOutsideWorkingDirectories` lets through without making them working directories
- Updated to parity with Claude Code v2.1.316

## 0.3.315

- Updated to parity with Claude Code v2.1.315

## 0.3.314

- Added `sandbox_required_unavailable` to `startup_failure_reason`, for the result Claude Code writes when a required sandbox cannot run
- Added `permissions.blockWritesOutsideWorkingDirectories` to the `Settings` type
- Added `prewarm()` (alpha) to the `@anthropic-ai/claude-agent-sdk/core` entry point
- Fixed a settings file left out of `settingSources` still supplying some settings, such as auto mode rules and saved permission consents
- Updated to parity with Claude Code v2.1.314

## 0.3.313

- Updated to parity with Claude Code v2.1.313

## 0.3.312

- Added `autoMode`, `skipAutoPermissionPrompt`, `useAutoModeDuringPlan` and `permissions.disableAutoMode` to the `Settings` type
- Added `unanswered` (`skipped`, `replied_in_chat` or `dismissed`) to AskUserQuestion answers' per-question `annotations`; send it only when `system/init` lists the `ask_user_question_unanswered_v1` capability
- Fixed `resolveSettings()` returning mistyped managed auto-mode settings, such as `permissions.disableAutoMode: true`, as written instead of reading them as the CLI does; a user or project settings file whose auto-mode keys hold an invalid value is now skipped, as in the CLI
- Updated to parity with Claude Code v2.1.312

## 0.3.311

- Added `cacheCreationEphemeral5mInputTokens` and `cacheCreationEphemeral1hInputTokens` to `ModelUsage`, splitting `cacheCreationInputTokens` by cache lifetime
- Changed background start-up work to wait until the first model request is sent, for about 10 seconds at most, when the first message arrives during start-up
- Changed the minimum supported Node.js version from 18.0.0 to 18.14.0
- Updated to parity with Claude Code v2.1.311

## 0.3.310

- Updated to parity with Claude Code v2.1.310

## 0.3.309

- Fixed host-supplied `managedSettings` dropping `disableAllHooks`, `disableSkillShellExecution` and empty `allowedHttpHookUrls` / `httpHookAllowedEnvVars` lists
- Changed `extractFromBunfs()` to extract the embedded CLI into its own per-user temp directory (`claude-agent-sdk-<uid>`, or `claude-agent-sdk` on Windows) instead of Claude Code's temp root
- Changed `extractFromBunfs()` to reuse an already-extracted file only when its bytes match the embedded binary, replacing it otherwise
- Updated to parity with Claude Code v2.1.309

## 0.3.308

- Updated to parity with Claude Code v2.1.308

## 0.3.307

- Added `wakeup_source` to the `command_lifecycle` `started` frame of a scheduled wakeup or task, and `scheduled_for` for a wakeup (capability `lifecycle_wakeup_source_v1`), so a host can tell which one fired
- Added `supportedDialogKinds` to browser SDK `query()`, sent on `initialize`; a non-empty list requires `onUserDialog`
- Updated to parity with Claude Code v2.1.307

## 0.3.306

- Updated to parity with Claude Code v2.1.306

## 0.3.305

- Added `recommendations` and `fix` to the `get_usage` response's behavior windows
- Fixed servers set with `setMcpServers` being replaced later in the session by a same-named server from the user's own settings
- Fixed `startup()` with `initializeTimeoutMs: null` counting time spent in SessionStart or Setup hooks against its 60-second limit; `null` now works like leaving the option out
- Changed the `startup()` and `prewarm()` timeout error for a start with no open SessionStart or Setup hook: it lists possible causes and no longer says to check authentication and network
- Updated to parity with Claude Code v2.1.305

## 0.3.304

- Added `suspendSseStream(query)` and `resumeSseStream(query)` to the browser SDK: close a query's event stream and reopen it later without ending the query
- Added stable row ids to `getContextUsage()`, and, when the CLI answers on its own stdio, plugin ids, agent and skill file paths, and per-server MCP instruction token shares
- Fixed `startup()` timing out while a SessionStart or Setup command hook was running when no `initializeTimeoutMs` is passed: up to 10 minutes of that time no longer counts toward the 60-second limit, and the timeout error now says what the process reported
- Fixed `startup()` keeping every `hook_progress` message of a running SessionStart or Setup hook in memory until it resolved; it now keeps only the newest one for each hook
- Updated to parity with Claude Code v2.1.304

## 0.3.303

- Updated to parity with Claude Code v2.1.303

## 0.3.302

- Fixed structured output results delivering a response's output as `structured_output` when the API refused that response; the result is now an error with no payload
- Changed an omitted `permissionMode` to start in `default` mode on third-party providers, with telemetry off or on a fresh install; pass `permissionMode: 'auto'` to keep auto mode
- Changed fork subagents (`subagent_type: "fork"`) to be on by default in SDK sessions, as in the terminal; `run_in_background` is still offered, and `CLAUDE_CODE_FORK_SUBAGENT=0` turns them off
- Updated to parity with Claude Code v2.1.302

## 0.3.301

- Added per-tool permission policies to sdk-type MCP server configs: `tools` entries with `permission_policy` `always_ask` or `always_deny`, applied on `initialize` and `setMcpServers()`
- Added `BUILTIN_TOOL_NAMES` and `LEGACY_TOOL_NAME_ALIASES` exports: the public built-in tool names and their earlier names, for checking permission rules and tool settings
- Added `addPlugins` to `Query.reloadPlugins()` so a host can load more plugin folders into a running session
- Fixed `setModel()` with a model ID failing while the account is at its five-hour or weekly usage limit; the model now applies and the next message reports the limit
- Changed the error when a full disk keeps the login from being refreshed: `error` is now `invalid_request`, not `authentication_failed`, and `api_error_status` is `null`, not 401
- Changed `mcpServerStatus()` to still report a tool's `_meta.ui.visibility` when the rest of its `_meta.ui` fails validation
- Updated to parity with Claude Code v2.1.301

## 0.3.300

- Fixed `importSessionToStore` skipping transcript rows that contain a Unicode line or paragraph separator (U+2028, U+2029) on Node 24 and Bun
- Fixed a background subagent's final report in auto mode being joined into one turn with another message from the same subagent; the report now always runs as its own turn
- Fixed `rewind_conversation` with `interrupt_if_running` stopping the running turn before refusing with "unseen later turn"
- Reverted `canUseTool` options carrying `suppressAlwaysAllowRule: true` for connector tools that an organization set to require approval (added in 0.3.292)
- Improved the browser SDK bundle (`@anthropic-ai/claude-agent-sdk/browser`): 40% smaller to download, by no longer bundling a Node `crypto` polyfill
- Changed `thinking: { type: 'disabled' }` and `maxThinkingTokens: 0` to run as adaptive thinking on models that can't turn thinking off
- Changed `updatedInput` from PreToolUse and PermissionRequest hook callbacks: it is now validated like Claude's own input and unknown keys are dropped; `canUseTool` is unchanged
- Updated to parity with Claude Code v2.1.300

## 0.3.299

- Added an optional `nextFireAt` (epoch ms of the next run) to the CronCreate and CronList tool outputs
- Added `property_order` to the `elicitation` control request: a form's field names in the order the MCP server listed them, for hosts whose transport keeps no JSON object key order
- Fixed `rewind_conversation` answering "target not found" for a message stopped during its prompt hooks or plugins: until a reply or input follows, it answers `rewound: true` with a null `prefillText`
- Fixed in-process SDK MCP servers named `constructor` or `toString` being silently dropped when a `prewarm()` process is claimed with `SpareProcess.claim()`
- Fixed queued user messages with content-block arrays running together without a line break when merged into one turn
- Fixed `origin.body` on a user message that merges several queued peer messages (from other sessions or agents) carrying only the first message's text; it is now omitted
- Changed `initialize`, `mcp_set_servers` and `claim_session` to refuse the reserved MCP server names `__proto__`, `__defineGetter__`, `__defineSetter__`, `__lookupGetter__`, `__lookupSetter__`
- Updated to parity with Claude Code v2.1.299

## 0.3.298

- Updated to parity with Claude Code v2.1.298

## 0.3.297

- Updated to parity with Claude Code v2.1.297

## 0.3.296

- Added `claude_code_version` to the `initialize` control response so clients know the CLI version before the first turn
- Added `autoCompactWindow` to `AgentDefinition`, so a subagent can auto-compact earlier than the main conversation's window
- Fixed the `sandbox` option discarding an inline `settings.sandbox` block: the two now merge, the option's values win, and deny and credential lists from both sides are combined
- Changed the default limit on MCP tool descriptions sent up front and on MCP server instructions, in-process SDK servers included, from 2,048 to 4,096 characters
- Changed permission answers that arrive after a restart to be parsed like live ones: over 4,096 `updatedPermissions` entries count as a denial, and a malformed list is ignored as a whole
- Updated to parity with Claude Code v2.1.296

## 0.3.295

- Added `overageEnabled` to `SDKRateLimitInfo`: on usage-limit warnings, whether the account has extra usage turned on
- Fixed an MCP server added with `mcp_set_servers` sometimes keeping an outdated tool list when another server in the same request connected later
- Fixed assistant text blocks losing their `citations` in streamed responses
- Fixed Claude being told "disabled by the user" about an in-process MCP server that was switched off with `toggleMcpServer()`
- Fixed `rate_limit_event` with status `allowed_warning` omitting `overageStatus`, `overageResetsAt` and `overageDisabledReason`, which `allowed` and `rejected` events already carry
- Changed MCP tool descriptions the model loads through tool search, including those from in-process SDK servers, to be cut at 16,384 characters instead of 2,048
- Changed a permission answer whose `updatedPermissions` holds over 4,096 updates, rules and directories to count as a denial
- Changed `tool_result_meta[].non_execution_kind` to be absent when a mod withheld the result of a tool that ran without error; it was `permission-rule`
- Changed `pasted_content` on user messages to be ignored when it holds over 1,000 entries and blocks in all
- Changed how the SDK passes option values to Claude Code: the values of its named options are now sent in the same argument as their flag (`--flag=value`)
- Changed `tool_use_result` for MCP Apps tools: `structuredContent` or `_meta` over 8,388,608 JSON characters is left off, and `_meta.ui` with no `ui://` resource no longer lifts the ordinary caps
- Changed `tool_use_result` for MCP tools: when a long result is saved to a file, or cut because it could not be, the text kept past 500,000 characters is dropped, with a note of how much
- Changed `tool_use_result` for MCP tools: a result `_meta` over 1,048,576 JSON characters is left off, except for SDK-server tools; so is text blocks' `_meta` that totals over 65,536
- Updated to parity with Claude Code v2.1.295

## 0.3.294

- Updated to parity with Claude Code v2.1.294

## 0.3.293

- Added an optional `subagent_type` to `background_tasks_changed` task entries, so hosts can name each subagent's type without pairing with `task_started`
- Updated to parity with Claude Code v2.1.293

## 0.3.292

- Added `agent_id` to the `assistant` and `user` messages a subagent produces; it equals the `task_id` on that subagent's task events and stays the same when the subagent is resumed
- Added `parent_task_id` to `task_started` events and `background_tasks_changed` entries, naming the subagent task that launched a task
- Added `run_id` to background task events and `origin.runId` to task notifications, so a host can tell a resumed task's runs apart
- Added typed `sections` and `notes` to the `ListAgents` tool's `tool_use_result`, so hosts can list agents without parsing its text
- Added `recipient_kind` to SendMessage `tool_use` inputs on assistant messages, and their top-level `approve` is now always a boolean, so hosts no longer infer them from the raw input
- Added two optional fields to the `ReadNotifications` tool output: `read_at`, when the tool read the session's queued notifications, and `arrived_at` on each notification, when it reached the session
- Fixed subagents with a declared auto permission mode having their tool calls decided by the auto-mode classifier instead of the canUseTool callback when auto mode is unavailable
- Changed `background_tasks_changed` for a finishing background task to arrive after that task's `task_updated` and `task_notification`
- Changed `canUseTool` options to carry `suppressAlwaysAllowRule: true` for connector tools that an organization set to require approval, so hosts can hide their "always allow" choice
- Updated to parity with Claude Code v2.1.292

## 0.3.291

- Updated to parity with Claude Code v2.1.291

## 0.3.290

- Added an optional `offset` field to the WebFetch tool input for reading on through long pages
- Fixed failed Claude in Chrome tool calls dropping the result's `_meta`: when the result has one, `tool_use_result` is now `{ content, _meta }`, as for other MCP tools
- Fixed deny and ask rules missing `toolAliases` tools when written with a wildcard (`Bash*`), a match-all pattern (`Bash(**)`, also on the mapped name), or an input field also in `disallowedTools`
- Fixed a user message sent again under the same `uuid` being replayed (`--replay-user-messages`) while the first copy still waited for its turn; its replay now comes when a turn takes it
- Fixed `includePartialMessages` streams leaving a message without `message_stop` when the stream was cut, interrupted or fell back to non-streaming
- Changed `user_message_uuid`, `user_message_uuids` and `resume_reason` to also be set on a turn a restarted worker resumes from a permission answer or from tool calls still in flight
- Updated to parity with Claude Code v2.1.290

## 0.3.289

- Updated to parity with Claude Code v2.1.289

## 0.3.288

- Updated to parity with Claude Code v2.1.288

## 0.3.287

- Added optional remote-session latency fields (`first_text_post_queue_wait_ms`, `first_text_post_queued_behind`) to the success result message
- Fixed `includePartialMessages` streams sending a cut-short reply's `message_stop` late or never, so apps could show the reply as still in progress
- Fixed the error for a revoked claude.ai login, which now reads "Failed to authenticate: OAuth token revoked" instead of a generic or "does not have access" message
- Fixed a tool call to an in-process MCP server being left waiting after `toggleMcpServer()` disabled the server or `setMcpServers()` removed it
- Fixed `commands_changed` arriving before `init`, or twice, at session start: the `initialize` response now includes commands registered at startup
- Changed `tool_use_result` for a WebFetch or WebSearch call that steps aside for a priority "now" message to `{ detachedToolCall: true }`; the result follows in a later turn
- Changed `tool_use_result` for MCP tools: `structuredContent` over 1,048,576 JSON characters is left off and `structuredContentOmitted: true` set, except for SDK-server and MCP Apps tools
- Updated to parity with Claude Code v2.1.287

## 0.3.286

- Added the initialize response field `sdk_mcp_manifests_parked` and the `system/init` capabilities `sdk_mcp_manifests` and `sdk_mcp_tools_list_changed`
- Fixed foreground subagents sometimes not receiving the task-tracking tools listed in `tools` or `allowedTools`
- Fixed an SDK MCP server listing no tools when one tool's schema cannot be converted to JSON Schema; that tool is now left out with a warning naming it
- Fixed `toggleMcpServer()` not disconnecting, and failing to re-enable, an in-process MCP server created with `createSdkMcpServer()`, except one named `claude-in-chrome`
- Changed a person's priority `now` message to move running shell commands, agents and MCP calls to the background and join the running turn instead of stopping it
- Changed the TypeScript Agent SDK to leave an omitted `permissionMode` to Claude Code, so a settings `defaultMode` now applies and, on third-party providers or with telemetry off, the session starts in auto mode like `claude -p`; pass `permissionMode: 'default'` for manual approvals
- Updated to parity with Claude Code v2.1.286

## 0.3.285

- Added an optional `read.title` (the artifact's stored title) to the Artifact tool's structured read result
- Added `provider_not_allowed` to `startup_failure_reason` and `allowedProviders` to the `Settings` type
- Fixed sessions with `CLAUDE_CODE_FORK_SUBAGENT=1`: a subagent's own Agent call now runs in the foreground, so the subagent gets the child's result
- Fixed `getSessionMessages()` leaving out a message sent while Claude was working when the process stopped before the reply, or when another prompt followed it with no reply in between
- Fixed `toggleMcpServer(name, false)` leaving the connection open for a server that had not yet connected when the session started, or whose config was edited after it connected
- Fixed `rewind_conversation` leaving a backgrounded MCP tool call running after the message that started it was removed
- Changed Bash/PowerShell `timeout` to bound a `run_in_background` command (was ignored; default 30 min, max 2 h); the `stopped` task notification for a stop at that limit says why
- Changed `getSubagentMessages()` to also return the messages a subagent read while it ran, such as a message sent to it; `offset` and `limit` count these rows
- Updated to parity with Claude Code v2.1.285

## 0.3.284

- Added a renamed skill's directory name to its `SlashCommand` `aliases` when the name is plain and Claude Code ships no command by that name
- Added `applied.ultracodeAvailable` and `applied.ultracodeRequested` to `getSettings()`: whether this session can run Ultracode, and whether it is requested, independent of whether it is in effect
- Fixed `forkSession()` copies reading back the wrong history when cut at a progress row or fork briefing after a rewind, or when the session was compacted with some messages kept
- Fixed `getSessionMessages()` leaving out messages from other agents, sessions and channels that the CLI transcript shows
- Fixed `{ decision: 'block' }` returned by Elicitation and ElicitationResult hook callbacks being ignored; it now declines the MCP elicitation
- Fixed `query()` closing stdin before a follow-up turn woken by a finished background agent, which failed that turn's hooks, `canUseTool` and SDK MCP calls with "Stream closed"
- Changed the first turn to still wait up to 2s for connecting MCP servers named in `allowedTools` or by an `mcp_tool` hook, even with `CLAUDE_CODE_MCP_STARTUP_WAIT_MS` set to `0`
- Changed `applyFlagSettings({ ultracode: true })` to keep the current effort level instead of switching to `xhigh`; an `effortLevel` that changes the level without `ultracode` turns Ultracode off
- Updated to parity with Claude Code v2.1.284

## 0.3.283

- Added `plugin_errors` to the `SDKSystemMessage` type (`system/init`), including `path` for a `--plugin-dir` entry that did not load
- Fixed `getSessionMessages()` returning, and `forkSession()` copying, a rewound-away branch when the newest branch ends at a meta row or a local command's rows
- Changed stream-json output to include warnings and notices raised during a turn as `system/informational` messages; it previously dropped them
- Changed the `set_max_thinking_tokens` control request: omitting `max_thinking_tokens` now leaves the session's thinking budget unchanged; send `null` to reset it to the session default
- Updated to parity with Claude Code v2.1.283

## 0.3.282

- Added support for `strictKnownMarketplaces` and `blockedMarketplaces` in host-supplied `managedSettings`: the allowlist applies only where admin policy sets none; the blocklist adds to the admin's
- Added `@anthropic-ai/claude-agent-sdk/core`, a smaller entry point for apps that bundle the SDK (query, MCP tool helpers, session mutations, `resolveSettings`); it uses your installed zod and MCP SDK
- Added `prewarm()` and `SpareProcess.claim()` (alpha): start a Claude Code process before its session is known and bind it to a folder and its per-session options later
- Fixed `readMcpResource()` relaying content `_meta` keys under the CLI-reserved `com.anthropic/` prefix; they are now dropped, as for tool results
- Updated to parity with Claude Code v2.1.282

## 0.3.281

- Added optional `trigger`, `user_message_uuid` and `timestamp` fields to the `conversation_reset` message so clients can tell what reset the conversation, match a /clear to its message, and show when the reset happened
- Fixed permission and dialog callbacks still being invoked for requests that arrived after `close()`
- Fixed control requests issued after a query closed hanging or leaking, and permission prompts that could not be cancelled after a cancelled request was redelivered
- Fixed `session_state_changed` staying at `requires_action` after an overlapping permission prompt and sandbox network-access prompt were both answered
- Improved SDK package size and load time: `sdk.mjs` no longer bundles unused dependencies (1.47 MB → 0.97 MB)
- Improved startup time for `query()` sessions with in-process MCP servers (`createSdkMcpServer`) by running their handshake inside the SDK; `initialize` may now wait up to 250 ms for them
- Improved SDK session start-up: the CLI now answers the host's initialize request before starting its background start-up work
- Changed the `Settings` type's `attribution` field to `boolean | {...}`; TypeScript code that reads `attribution.commit` from returned settings needs a type narrow
- Updated to parity with Claude Code v2.1.281

## 0.3.280

- Added optional `fireReason` to the task-notification `SDKMessageOrigin`; a local host's declared scheduled-task fire is honored only in a process it started with `CLAUDE_CODE_HOST_SCHEDULED_RUN=1`
- Added `verbatimPrompts` option: prompts are delivered as written — no `@path` expansion, no slash-command dispatch and, on current CLIs, no ambient attachments with the prompt (Claude Code 2.1.248+)
- Added `_meta` to `mcpServerStatus()` tool entries, carrying a tool's MCP Apps `ui` metadata so a host can find its `ui://` resource
- Added `readMcpResource()` (alpha) to read an MCP Apps `ui://` resource from an MCP server that Claude Code connected
- Improved `askSideQuestion()`: asked while a turn is running, it now sees that turn (its prompt, replies and finished tool results so far) instead of only the last completed turn
- Improved unattended retry (`CLAUDE_CODE_RETRY_WATCHDOG`): a usage-limit wait emits `rate_limit_event` (`rejected`, `resetsAt`) as it begins; `api_retry` heartbeats continue while sub-agent work waits
- Changed `session_state_changed` events (`CLAUDE_CODE_EMIT_SESSION_STATE_EVENTS=1`) to report `requires_action` while an MCP elicitation waits on the user, as for permission prompts
- Changed headless sessions to cancel an MCP server's pending form question when the tool call that drew it ends
- Updated to parity with Claude Code v2.1.280

## 0.3.279

- Updated to parity with Claude Code v2.1.279

## 0.3.278

- Updated to parity with Claude Code v2.1.278

## 0.3.277

- Added an optional `builtin` field to `SlashCommand`, set when a command is built into Claude Code
- Added `pasted_content` to `SDKUserMessage`: text the user pasted rather than typed, appended after the typed prompt
- Added optional remote-session latency fields (`first_text_post_ms`, `first_text_post_wall_ms`, `first_stream_post_queue_wait_ms`, `first_stream_post_queued_behind`) to the success result message
- Added `'userSettings'` as an `updateSettings()` source, accepting only `effortLevel`, which is saved for the session's current model as `/effort` saves it
- Fixed a resumed or forked session's `total_cost_usd`, `modelUsage` and `get_usage` totals starting at zero instead of continuing from the earlier turns (`maxBudgetUsd` is unchanged)
- Changed `SDKUsageReport` usage rows to always carry `severity` and `is_active`: the report relays only rows from a live server reply, and none while the usage fetch is failing
- Updated to parity with Claude Code v2.1.277

## 0.3.276

- Updated to parity with Claude Code v2.1.276

## 0.3.275

- Fixed a deferred tool call's result being emitted with internal keys such as `toolUseResult` instead of `tool_use_result` when the tool re-runs at the start of a resumed turn
- Fixed `getSessionMessages()` and `forkSession()` sometimes missing a turn's assistant message when called right after the turn's `result` message
- Fixed `forkSession({ upToMessageId })` rejecting a client-supplied `SDKUserMessage.uuid` that is not in UUID format
- Fixed `forkSession` rejecting the id that `getSessionMessages` returns for a message sent while Claude was working, and a fork showing a re-run prompt twice
- Fixed `getSessionMessages()` omitting a task notification or other queued message that Claude read while running a tool; it now comes back where Claude read it
- Updated to parity with Claude Code v2.1.275

## 0.3.274

- Added `startup_failure_reason` to the error result a stream-json run writes before exiting on a known startup failure
- Added `mcpServer: {name, source}` to `canUseTool` options, `mcp_server` to tool hook inputs, and `source` to MCP server status rows, so hosts can key trust on `source === "sdk"`
- Added `CLAUDE_CODE_MCP_STARTUP_WAIT_MS` (pass via `env`) to bound or disable (`0`) the first-turn wait for connecting MCP servers
- Added `CLAUDE_CODE_EMIT_STARTUP_TIMING=1` for stream-json hosts: the session's first `system/init` then carries the per-phase `startup_timing` breakdown that cloud sessions already emit
- Fixed `getSessionMessages()` omitting a message the user sent while Claude was running a tool; it now comes back as a user message where Claude read it
- Fixed missing `origin: {kind: 'task-notification'}` on the replayed user message when a background task finishes during a running turn (`--replay-user-messages`)
- Improved startup: the first turn no longer waits up to 2s for connecting MCP servers from settings files or plugins whose tools tool search defers; `options.mcpServers` servers are still awaited
- Changed queued background-task completions to share one model call: each still gets its own `result`, all but the last empty with `num_turns: 0`
- Updated to parity with Claude Code v2.1.274

## 0.3.273

- Added a `usage_report` sibling (`SDKUsageReport`: session totals, the plan's usage rows as the server sends them, extra usage) on the assistant message that delivers a headless `/usage` result
- Added `reason: "worker_restart"` to `task_notification` messages when a background task was stopped by a worker process restart
- Added a one-line transcript notice when the SDK host's `Stop` or `SessionStart` hook callback times out, shown once until the host answers again
- Fixed a `Stop`, `SubagentStop` or `SessionStart` hook callback that exceeds its timeout being reported as a hook failure and discarding other hooks' decisions; it now counts as no decision
- Fixed the browser SSE transport dropping the live slash-command list update (`system/commands_changed`)
- Updated to parity with Claude Code v2.1.273

## 0.3.272

- Updated to parity with Claude Code v2.1.272

## 0.3.271

- Added optional `omitClaudeMd` to `AgentDefinition` in the `agents` option, so a subagent can run without user, project and local CLAUDE.md files; managed policy files still load
- Fixed `listSessions`, `getSessionMessages` and `getSessionInfo` with `dir` on Windows not finding sessions for a directory on a mapped network drive or SUBST drive
- Fixed `sessionStore` resume losing the global config when it is stored under the legacy `.config.json` name or an OAuth-suffixed file name
- Removed `persistent` from the `MonitorInput` tool type
- Updated to parity with Claude Code v2.1.271

## 0.3.270

- Updated to parity with Claude Code v2.1.270

## 0.3.269

- Changed `user_message_uuid`, `user_message_uuids` and `resume_reason` to be stamped on a turn's first complete assistant message as well as its first stream event when partial messages are on
- Fixed `result.permission_denials` omitting Read, Edit and Write calls blocked by a path-scoped deny rule
- Fixed interrupts and permission responses being delayed while a host-started MCP server OAuth sign-in waited on a slow authorization server
- Fixed missing `tool_use_id` on `task_started` / `task_notification` when the CLI resumes a background subagent on its own; they now carry the agent's last call id
- Changed plan mode to route writes through `canUseTool` even when `allowDangerouslySkipPermissions` is set; the flag now only enables switching to `bypassPermissions` later
- Updated to parity with Claude Code v2.1.269

## 0.3.268

- Added `result_index` to result messages: the result's position in delivery order within the run, from 0
- Added `local_command` to the result message of a turn that ran a slash command without entering the model loop, carrying the command's name
- Added `hold_on_cache_impact` to the `reload_plugins` control request (`Query.reloadPlugins({ holdOnCacheImpact: true })`): holds a reload that would invalidate the session's prompt cache
- Added `resume_reason` to assistant, stream-event and result messages, set only on the automatic re-run of a turn a host restart interrupted
- Added `kind` (used, free, buffer, deferred) to each category in the `get_context_usage` control response, matching the `/context` result's `context_usage` rows
- Added optional `defaultToNo` and `suppressAlwaysAllowRule` hints to `canUseTool` options: the prompt should open on its decline option, or offer no persistent "always allow" choice
- Changed `setModel()` to confirm a model id the CLI doesn't know locally with the API the first time a session uses it, instead of refusing it as unrecognized
- Changed `user_message_uuid` on the automatic re-run of an interrupted turn to name that turn's last user prompt
- Changed the `initialize` success response to always include `pending_permission_requests` (empty when nothing is pending), so clients can tell that apart from an older CLI
- Changed the task-tracking tools (TaskCreate/Get/Update/List, TodoWrite) to be default tools only on Claude 3.x, Opus 4.0–4.7, Sonnet 4.0–4.6 and Haiku 4.5; elsewhere list them in `tools`/`allowedTools`
- Updated to parity with Claude Code v2.1.268

## 0.3.267

- Added `getCcrEvent(query, message)` and `getSseLastSequenceNum(query)` to the browser SDK's SSE transport, plus `fromSequenceNum`, `onCatchUpTruncated` and `onDeliveryUpdate` SSE options
- Changed `systemPrompt` recording to default on for custom prompts and appends (a mid-session prompt change takes effect at the next compaction); pass `snapshot: false` to keep per-request rendering
- Updated to parity with Claude Code v2.1.267

## 0.3.266

- Updated to parity with Claude Code v2.1.266

## 0.3.265

- Added `user_message_uuid` and `user_message_uuids` to a synthetic turn's first reply and result for a message sent with `isSynthetic: true` and a `uuid`, naming the message that started it
- Added `user_message_uuid` and `user_message_uuids` to the first reply and the result of a turn Claude Code started itself, such as a resume, naming the messages you sent that it picked up mid-turn
- Fixed `user_message_uuid` missing from the success result of a turn that sent no API request, such as a slash command
- Fixed multi-turn sessions resetting the shell working directory to the `cwd` option at each new user message; a `cd` made by the agent now persists across turns, as in the interactive app
- Changed `user_message_uuid` to be set on the first reply after each change of the message a turn is answering, instead of on one reply frame per turn
- Updated to parity with Claude Code v2.1.265

## 0.3.264

- Updated to parity with Claude Code v2.1.264

## 0.3.263

- Updated to parity with Claude Code v2.1.263

## 0.3.262

- Updated to parity with Claude Code v2.1.262

## 0.3.261

- Added `pluginDelivery: 'initialize'` to send `plugins` over stdin so the launch command line no longer grows with the plugin count (fixes Windows start failures with many plugins)
- Fixed `query()` throwing "Object not disposable" in runtimes without a native `Symbol.dispose`, such as Node ≤22 `vm` contexts (Jest's `node` environment, vitest `vmThreads`/`vmForks`) and Node <18.18
- Updated to parity with Claude Code v2.1.261

## 0.3.260

- Added optional `user_message_uuid` to `thinking_tokens` system messages, linking thinking progress to the user message that triggered the turn
- Added optional `first_content_frame_ms`, `first_stream_post_ms`, `first_stream_post_ack_ms` and `first_stream_post_wall_ms` fields to the success result message for remote-session latency breakdowns
- Fixed `managedSettings` `disableAutoMode: "disable"` (either spelling) being dropped by the restrictive-only filter instead of turning auto mode off for the spawned session
- Fixed `rewindFiles()` reporting success when no files could be restored (for example when checkpoint backups are missing); it now fails
- Changed `error_max_structured_output_retries` results to append the last StructuredOutput tool error; validation errors now name the offending key, allowed values, and actual length or count
- Changed `rate_limit_event` to also re-emit during an exceeded window on repeat 429s (about once per 30 seconds per limit window), so stream consumers can refresh stale rate-limit state
- Updated to parity with Claude Code v2.1.260

## 0.3.259

- Added `user_message_uuids` beside `user_message_uuid` on a turn's first reply frame and result: every user message the turn answered, so a reply to several merged messages can be matched to each
- Added `permissionPrompts: 'none'` option to auto-deny permission prompts in sessions with nobody to answer them, without disabling auto mode's classifier
- Updated to parity with Claude Code v2.1.259

## 0.3.258

- Updated to parity with Claude Code v2.1.258

## 0.3.257

- Added `thinkingTokens` to `ModelUsage` (a subset of `outputTokens`), and fixed result-message `usage.output_tokens_details.thinking_tokens` reporting 0 instead of the session's real count
- Added `tool_use_result.resourceLinks` on user messages carrying MCP tool results: the `resource_link` blocks the tool returned, so hosts can render returned files without parsing the result text
- Added optional `resource_links` to `task_notification` for an auto-backgrounded MCP tool call that completed, listing the files it returned by reference; join to the call via `tool_use_id`
- Fixed `mcp_reconnect` and `mcp_toggle` acting on a same-named `.mcp.json` / `~/.claude.json` server instead of the `--mcp-config` or `mcp_set_servers` one
- Fixed `mcp_toggle` disable also removing the tools of a sibling MCP server whose name extends the disabled one's (disabling `foo` dropped `foo__bar`'s tools)
- Changed `mcp_set_servers` to also list a server whose connection attempt throws under `added` (with a `failed` row in `mcp_status`), not only under `errors`
- Changed Agent tool calls to emit the periodic `tool_progress` heartbeat (`heartbeat: true`) like other long tools; heartbeat frames never clear a `subagent_retry` indicator
- Fixed the browser SDK bundle (`@anthropic-ai/claude-agent-sdk/browser`) never streaming any messages on engines without native `Symbol.dispose` (Safari/iOS, Firefox ESR, older Chromium)
- Fixed a background Bash task that is still running when a stream-json session ends right after an interrupt (stdin closed) never receiving its final `task_notification`
- Fixed `-p` giving up on a long-running background subagent without actually stopping it, so `background_tasks_changed` kept listing it and events for it arrived after its `stopped` notification
- Added `detail` option to `Query.getContextUsage()`: `'summary'` answers from the last response's usage and local estimates without per-category token-count API calls (default `'full'`)
- Updated to parity with Claude Code v2.1.257

## 0.3.256

- Updated to parity with Claude Code v2.1.256

## 0.3.255

- Updated to parity with Claude Code v2.1.255

## 0.3.254

- Updated to parity with Claude Code v2.1.254

## 0.3.253

- Updated to parity with Claude Code v2.1.253

## 0.3.252

- Updated to parity with Claude Code v2.1.252

## 0.3.251

- Updated to parity with Claude Code v2.1.251

## 0.3.250

- Updated to parity with Claude Code v2.1.250

## 0.3.249

- Updated to parity with Claude Code v2.1.249

## 0.3.248

- Added a per-server `timeout` for SDK-hosted MCP servers (`createSdkMcpServer({ timeout })`), overriding `MCP_TOOL_TIMEOUT` for that server's tool calls

## 0.3.247

- Added an optional `ambient` flag to `task_started`, `task_notification` and `background_tasks_changed` task entries so hosts can exclude housekeeping tasks from activity indicators
- Fixed the `permissionMode` on per-turn `system/init` frames reporting the mode at turn start instead of the live mode, so a mode switch right after submitting no longer sends a stale value

## 0.3.246

- Added optional `user_message_uuid` to error result messages and to the first assistant message or `stream_event` of each turn, linking a reply or failure to the user message that triggered it
- Added `modelUsage[*].costBasis` (`'list' | 'managed' | 'unknown'`) reporting which price table each model's `costUSD` was computed from
- Added `modelPricing` support in the `managedSettings` option for hosts that set `CLAUDE_CODE_PROVIDER_MANAGED_BY_HOST`; an admin-managed settings source that sets `modelPricing` still wins
- Added `perTaskStopAffordance` option: when set, `interrupt()` aborts only the current turn and keeps background agents and workflows running; otherwise (and for one-shot string prompts) they stop

## 0.3.245

- Updated to parity with Claude Code v2.1.245

## 0.3.244

- Updated to parity with Claude Code v2.1.244

## 0.3.243

- Added optional `queued_turn_count` to result messages: the number of queued user sends still pending when the result was produced, so hosts know whether another turn and result will follow
- Fixed `mcp_status` reporting a remote MCP server as connected after its connection dropped; it now reports pending while reconnecting, then connected or failed
- Fixed managed `disableAllHooks` also disabling hook callbacks registered through the `hooks` option; they now keep running, matching `allowManagedHooksOnly`
- Changed Read tool PDF results: the `document` block (or page `image` blocks for `pages` reads) now arrives inside the `tool_result` content instead of as a separate `user` message after it
- Updated to parity with Claude Code v2.1.243

## 0.3.242

- Updated to parity with Claude Code v2.1.242

## 0.3.241

- Updated to parity with Claude Code v2.1.241

## 0.3.240

- Updated to parity with Claude Code v2.1.240

## 0.3.239

- `total_cost_usd` / `modelUsage.costUSD` now include the 1.1× US-only-inference (data residency) multiplier when the response reports `inference_geo: "us"`
- A result held back for background subagents in one-shot mode now reports `total_cost_usd`, `duration_api_ms` and `modelUsage` as of its release, not the turn-end snapshot
- Fixed `SYSTEM_PROMPT_DYNAMIC_BOUNDARY` in an array `systemPrompt` being sent to the model as literal text on Bedrock, Vertex, Foundry, and gateway providers
- A repeated `initialize` on a running process is now followed by a `background_tasks_changed` snapshot of the live background tasks, so reconnecting hosts see work that is still running

## 0.3.238

- Added `is_backgrounded` and `spawn_depth` to `task_started` events for subagent tasks (`is_backgrounded` also on background Bash tasks)
- Added `suppressOriginalPrompt` to `UserPromptExpansion` hook output, matching `UserPromptSubmit`
- Added `command_lifecycle` state `refused`: a cross-session peer message the session's receive-side policy declines now reports this terminal state instead of producing no lifecycle frames
- Fixed SDK hook callbacks silently not applying after a host re-sends `initialize` to an already-running CLI; the response now reports `hooks_applied`
- Fixed `CLAUDE_CODE_ENABLE_PROMPT_SUGGESTION=true` not keeping `prompt_suggestion` messages on when the account is near, but not over, its usage limit
- Changed `vcs_state_changed` push events to emit one event per pushed branch

## 0.3.237

- Updated to parity with Claude Code v2.1.237

## 0.3.236

- `PostToolUse` hooks can return `hookSpecificOutput.classifierContext`, a short host-asserted note about a tool call's result that the auto mode permission classifier reads alongside that result

## 0.3.235

- Updated to parity with Claude Code v2.1.235

## 0.3.234

- Removed unused `bypass_permissions_disabled` from `ExitReason` type; the value was never emitted — TypeScript consumers with an explicit `case` branch get a compile error on upgrade (runtime unaffected)
- Updated the `ApiKeySource` type to include the values `system/init` actually reports (`ANTHROPIC_API_KEY`, `apiKeyHelper`, `/login managed key`, `none`)
- `vcs_state_changed` events report the directory the shell finished in (an inner `cd` is reflected)
- A peer `origin` injected by the host may declare the sending session's permission class (`fromMode`) so a same-class message is delivered to a recipient that runs without asking
- `SDKSystemMessage` (`system`/`init`) gains an optional `effort` field: the session's applied effort level, or `null` when none is sent. Set on Remote Control bridge init frames

## 0.3.233

- Notification hooks now fire for pending permission prompts on the SDK path, matching the interactive REPL behavior
- Todo/task-tracking tools (`TaskCreate`/`TaskGet`/`TaskUpdate`/`TaskList`, `TodoWrite`) are no longer in the default tool surface on Opus 4.8, Sonnet 5, Fable 5, Mythos 5, and newer models; name them in the `tools` option or reference them in `allowedTools` (or set `CLAUDE_CODE_ENABLE_TODO_TOOLS=1`) to keep them

## 0.3.232

- Subagent MCP `tool_result` frames whose result carries `_meta` now emit `tool_use_result` as `{ content, _meta }` (matching main-loop frames) instead of a bare value
- `/context` result messages now carry a structured `context_usage` payload (new `SDKContextUsage` type), so consumers can render the context-usage card without parsing the markdown table
- `vcs_state_changed` events now populate the `branch` field for push operations, sourced from the pushed ref

## 0.3.231

- Updated to parity with Claude Code v2.1.231

## 0.3.230

- Updated to parity with Claude Code v2.1.230

## 0.3.229

- Added `terminal_slash_commands` to the system init message so Remote Control clients can hide terminal-oriented commands
- Changed conversations whose messages alone exceed the API's 32 MB limit to end the turn with `terminal_reason` `"api_error"` instead of `"image_error"`; `StopFailure` `error_details` is `"request_body_over_limit: …"`

## 0.3.228

- Agent tool results (`AgentOutput`): `usage.output_tokens_details` is now carried through

## 0.3.227

- Updated to parity with Claude Code v2.1.227

## 0.3.226

- Updated to parity with Claude Code v2.1.226

## 0.3.225

- Fixed background subagents in headless/SDK sessions never resuming when a background shell command or Monitor they left running completed, so the subagent never saw the result

## 0.3.224

- Added `crossSessionInbound` and `dialogExpiry` settings: cross-session messages sent to a session running with bypassed permissions are held for your approval, and messages to other sessions auto-deliver
- Added `subkind: 'peer-send-message'` to the `task-notification` member of `SDKMessageOrigin`, marking a notification raised by a cross-session `SendMessage`
- Added `source: 'archive'` plugin config variant to `Settings`, with `url` and optional `sha256`, for installing plugins from a zip over HTTPS
- Added sandbox credential-masking fields to `Settings`: `decode: 'jwt'` with `maskClaims`, `extract`/`onExtractNoMatch` on `envVars`, and `awsPairs`/`sigv4` for AWS SigV4 re-signing
- Fixed long (>200 char) project paths resolving to another project's session directory under a shared sanitized prefix; session list/get/rename/tag/fork/delete and `/resume` no longer cross projects

## 0.3.223

- Added `resumeDropsTurn` option: with `resumeSessionAt`, declares the turn a truncating resume intends to drop; the CLI refuses the resume if anything else would be discarded
- Result messages for repeated 529 overload failures now include `api_error_status: 529`, so SDK consumers can detect overload terminations structurally instead of matching message text
- Bare headless (`-p` / SDK `query()` without `canUseTool`) now emits `system/permission_denied` stream events when a tool call is auto-denied
- Documented `usage` vs `modelUsage` on stream-json results: `usage` is main-loop-only and per-turn; `modelUsage` is cumulative, covers all query-pipeline calls, and is the field for cost accounting

## 0.3.222

- Fixed `query({ sessionStore, resume })` not carrying user `settings.json` (`apiKeyHelper`, `env`, `hooks`, `permissions`) into the resumed subprocess

## 0.3.221

- Improved `skills` option validation: malformed names (delimiters or control characters) and wildcard-form names are rejected with a clear error; use `skills: 'all'` to enable every skill
- Fixed external MCP servers passed via the `mcpServers` option not being connected before the first turn, which caused the model to emit tool calls as literal text

## 0.3.220

- Updated to parity with Claude Code v2.1.220

## 0.3.219

- Added opt-in `cancel_queued` to the interrupt control request (capability `interrupt_cancel_queued_v1`): cancels queued and pending-dispatch messages alongside the abort
- Added `fast_mode_disabled_reason` to result and init messages so SDK hosts can explain why fast mode is off
- Added `DirectoryAdded` lifecycle hook event to the control protocol, fired when a new working directory is registered mid-session
- Fixed the initialize response reporting `fast_mode_state` from the spawn-time model after a model switch
- Added `sandbox.network.strictAllowlist` to SDK settings types for deterministically denying non-allowlisted hosts in sandboxed commands
- Added `workflowSizeGuideline` to SDK settings types for setting the advisory dynamic-workflow size guideline

## 0.3.218

- `SkillToolOutput` now reports `background: true` when a forked skill was dispatched as a detached background agent
- Fixed the result event's `api_error_status` reporting null for rate-limit and overloaded errors delivered mid-stream; it now reports 429/529
- Added `canonicalModel` and `provider` to each `modelUsage` entry in result messages so downstream billing can look up the correct rate table for `costUSD`

## 0.3.217

- Changed subagents to no longer spawn nested subagents by default (depth cap lowered from 5 to 1); set `CLAUDE_CODE_MAX_SUBAGENT_SPAWN_DEPTH` to allow deeper nesting
- Added a cap on concurrently-running subagents (default 20, override with `CLAUDE_CODE_MAX_CONCURRENT_SUBAGENTS`)
- Fixed Remote Control sessions not re-sending pending permission prompts to clients that connect after the prompt appeared

## 0.3.216

- Added optional `skippedLinks` count to `rewindFiles` responses for paths the rewind safety guards refused to restore or delete
- Added `tool_result_meta` sidecar to user messages (`non_execution_kind`, `user_feedback`) so consumers can classify denied, interrupted, or cancelled tool calls without string-matching result prose
- Added optional `user_message_uuid` and `request_sent_wall_ms` fields to the success result message for cross-host request-latency correlation

## 0.3.215

- Updated to parity with Claude Code v2.1.215

## 0.3.214

- `set_permission_mode` now rejects unrecognized permission modes with an error instead of silently adopting them; the `'manual'` alias is accepted at every ingress
- Added optional `subkind: 'scheduled-trigger'` to the `task-notification` member of `SDKMessageOrigin`, marking deliveries that are the fired prompt of a user-configured scheduled task
- `applyFlagSettings({effortLevel})` now accepts `'max'` in its TypeScript type (runtime already supported it)
- Assistant messages truncated by `interrupt()` now carry `aborted: true`, so consumers can distinguish a mid-stream partial from a completed message
- Added optional `subagent_type` and `subagent_retry` fields to `tool_progress` messages so clients can show a subagent waiting out an API rate-limit retry
- The `system/init` message's `plugins` entries and the `reload_plugins` response now include each plugin's manifest `version`
- SessionStart hooks now report source `"fork"` instead of `"resume"` when the session begins as a fork

## 0.3.213

- Updated to parity with Claude Code v2.1.213

## 0.3.212

- Fixed dash-leading `resumeSessionAt` and `sessionId` values being passed to the CLI as separate argv tokens; both now use equals-form (`--flag=value`)
- Agent tool output now includes the resolved model when a mid-turn model swap changed the subagent's model

## 0.3.211

- Fixed `--replay-user-messages` with `--include-partial-messages` emitting the turn-start user replay after the first content block instead of before the turn's content events
- Added `SDKAssistantMessage.timestamp` (ISO-8601) to the live stream, matching `SDKUserMessage`; older emitters omit it, consumers should fall back to receive time
- Added rate-limit message prefix buckets (`USAGE_LIMIT_ERROR_PREFIXES` and siblings) as `@alpha` exports for classifying rate-limit messages without hand-mirrored lists
- Improved process-exit errors to include the CLI's stderr output, so a failed child reports its actual cause instead of only an exit code

## 0.3.210

- Added `timedOutAfterMs` to `BashToolOutput`, set when a command is auto-backgrounded on timeout

## 0.3.209

- Updated to parity with Claude Code v2.1.209

## 0.3.208

- Fixed a caller abort during a pending SDK hook callback being converted into hook success, which let PreToolUse-gated tools execute after the abort
- Fixed a per-query resource leak in the SDK's process tracking when spawning the CLI fails (nonexistent or inaccessible executable path)
- Fixed an SDK `UserPromptSubmit` hook callback exceeding its timeout killing the entire query with an empty error; it now blocks the prompt with a clear timeout message and the session continues
- Fixed `extraArgs` values that look like flags (e.g. `resume: '--version'`) being parsed as their own CLI flags; dash-leading values are now bound with equals-form argv
- Fixed an abort-listener leak: streaming queries sharing one `AbortController` no longer accumulate `abort` listeners on its signal after each completed query
- Fixed `createSdkMcpServer` docs pointing at a nonexistent env var; the MCP tool-call timeout knob is `MCP_TOOL_TIMEOUT`
- Fixed an uncaught exception when writing to stdin after the Claude Code subprocess has exited

## 0.3.207

- Fixed `canUseTool` returning `{behavior: 'allow'}` without `updatedInput` being rejected as a deny with a raw ZodError message; the tool now runs with the original input per the documented contract
- The Agent tool's structured result now has a published SDK type (`AgentToolCompletedOutput`) that matches the emitted object exactly

## 0.3.206

- Added `command_lifecycle` frames to stream-json and SDK sessions, reporting each uuid-stamped message's terminal state (`queued`/`started`/`completed`/`cancelled`/`discarded`); zero-API results no longer report stale `duration_api_ms`

## 0.3.205

- Interrupt control responses now include `still_queued` (UUIDs of queued async messages that will still run), `Query.interrupt()` returns the typed receipt, and `system/init` advertises an `interrupt_receipt_v1` capability for feature detection
- Added structured `name` and `body` fields to peer-message session events, exposing the sender display name and decoded message body

## 0.3.204

- Added `terminal_reason` values `tool_deferred_unavailable` (deferred tool resume found the tool gone — previously an `is_error` result with no reason, read as a clean completion by lifecycle sweeps) and `turn_setup_failed` (the turn-input builder threw before the turn started). Both classify as dead turns, so commands consumed by them report `command_lifecycle` state `cancelled`
- Fixed the post-merge cancel backstop cancelling every member of a coalesced prompt batch when a cancel named only one: uncancelled siblings now re-merge and run (previously they were reported `cancelled` — on remote transports that acknowledged them as processed, silently dropping messages nobody cancelled)
- Added `terminal_reason` values `api_error`, `malformed_tool_use_exhausted`, `budget_exhausted`, and `structured_output_retry_exhausted`. Turns that die on an exhausted-API-retry or malformed-tool-use give-up previously reported `completed`; budget and structured-output exhaustion results previously omitted `terminal_reason`. Commands consumed by such turns now report `command_lifecycle` state `cancelled` instead of `completed` (dup-over-loss)
- Updated to parity with Claude Code v2.1.204

## 0.3.203

- Added a `background_tasks_changed` system message with the full set of live background tasks on every membership change, so consumers can track background activity as a level instead of pairing `task_started`/`task_notification` edges
- Fixed stable releases shipping a `sdk.d.ts` with unresolved type references that broke consumer typechecking with `skipLibCheck` disabled

## 0.3.202

- Added `parent_agent_id` field to subagent session messages for building depth-2+ agent trees from disk-persisted metadata
- Fixed `apply_flag_settings` with a non-object settings value crashing the session instead of returning a control error

## 0.3.201

- Updated to parity with Claude Code v2.1.201

## 0.3.200

- Added `'manual'` as an accepted alias for the `'default'` permission mode in SDK inputs
- Fixed `onSetPermissionMode` callback not firing for SDK-hosted Remote Control sessions
- Fixed `set_model` control request accepting unrecognized model strings; invalid models are now rejected before latching

## 0.3.199

- Added `requestId` to `canUseTool` callback options for correlating out-of-band permission responses, and support for returning `null` to suppress the SDK's automatic control response
- Added `blocked` field to `workflow_agent` progress events indicating when an agent was blocked by the auto-mode safety classifier
- Added `mode:"mask"` and per-credential `injectHosts` to `sandbox.credentials` settings types for injecting masked credentials into sandboxed commands

## 0.3.198

- Added a runtime warning when `canUseTool` is configured alongside `allowedTools` or `bypassPermissions`, which shadow the callback
- Added per-server `request_timeout_ms` option to `mcp_set_servers` control request
- Fixed `SDKUserMessage.isSynthetic` not being mapped to `isMeta` on ingestion, which could cause synthetic messages to be treated as real user messages
- Fixed workflow progress events silently dropping earliest agents from the list while the phase counter remained correct

## 0.3.197

- Updated to parity with Claude Code v2.1.197

## 0.3.196

- Added `prompt_id` field to hook input payloads for correlating hook events with OpenTelemetry prompt-level events
- Fixed control protocol deduplication dropping tool-use IDs after 1000 resolutions, which could cause duplicate `tool_result` deliveries in long-running sessions

## 0.3.195

- Added `Query.reinitialize()` to re-send the initialize control request and redeliver pending permission/dialog prompts after a transport gap
- Fixed `commands_changed` event not being emitted for synced skills when the skill list resolves before the change-detector subscribes

## 0.3.194

- Updated to parity with Claude Code v2.1.194

## 0.3.193

- Added `promptSuggestions` option to Browser SDK `query()` to opt the remote CLI into emitting follow-up suggestions
- Fixed brief console window flashes on Windows when spawning CLI subprocesses

## 0.3.192

- Updated to parity with Claude Code v2.1.192

## 0.3.191

- Added `old_source` field to `NotebookEdit` tool results for `replace` and `delete` operations, enabling inline diffs
- Added `seven_day_overage_included` to `SDKRateLimitInfo.rateLimitType` for per-model weekly usage limits
- Added `model_scoped` array to usage response for per-model weekly limit windows with utilization and reset times
- Fixed fast mode reverting to standard after the first turn when `settingSources` includes user/project settings

## 0.3.190

- Updated to parity with Claude Code v2.1.190

## 0.3.188

- Updated to parity with Claude Code v2.1.188

## 0.3.187

- Added `sandbox.credentials` to SDK settings types for configuring credential file and environment variable denial in sandboxed commands

## 0.3.186

- Added `agent_id` field to `can_use_tool` control requests — background agents now forward permission prompts to `canUseTool` instead of auto-denying, and stdin stays open while background tasks are running
- Added `ReadMcpResourceDirTool` tool type to SDK schemas — MCP resource directory listing is now a dedicated tool instead of a fallback inside `ReadMcpResourceTool`
- Added `rewind_conversation` control request for rewinding a conversation to a previous point with durable resume anchor support

## 0.3.185

- Updated to parity with Claude Code v2.1.185

## 0.3.184

- Updated to parity with Claude Code v2.1.184

## 0.3.183

- Updated to parity with Claude Code v2.1.183

## 0.3.182

- Updated to parity with Claude Code v2.1.182

## 0.3.181

- Added `errorCode`, `canUserPurchaseCredits`, and `hasChargeableSavedPaymentMethod` fields to `SDKRateLimitInfo` for detecting credits-required rate limits
- Added `tool_use_meta.icon_url` to assistant messages, populated from MCP server directory metadata
- Fixed SDK-hosted Remote Control sessions dropping `file_attachments` from inbound user messages

## 0.3.180

- Updated to parity with Claude Code v2.1.180

## 0.3.179

- Added optional `tool_use_meta` sidecar to assistant messages with display-friendly names for tool calls, so SDK consumers can render human-readable labels instead of raw wire names
- Fixed `-p` mode exiting before a completed background agent's notification was delivered, causing interim text to ship as the final result
- Fixed remote (stream-json) sessions appearing busy for the entire duration of a background workflow — the turn result is now emitted at the turn boundary and the session reports idle while background tasks continue

## 0.3.178

- Spawn failures on an existing native binary now explain the likely libc mismatch (musl binary on a glibc host) and suggest `options.pathToClaudeCodeExecutable`
- Permission-denied advisory messages now carry typed denial reasons (`safetyCheck`, `asyncAgent`), enabling SDK consumers to programmatically match denial causes
- Fixed `UserPromptSubmit` hook block feedback not being emitted to the SDK event stream — consumers can now see why a prompt was blocked by a hook instead of a silent hang
- Remote Control workers now send a `worker_shutting_down` system message on graceful exit so remote clients can show why the session ended
- Fixed MCP server-level specs (`mcp__server`, `mcp__server__*`) in `disallowedTools` being silently ignored — they now correctly remove all tools from the named server

## 0.3.177

- Updated to parity with Claude Code v2.1.177

## 0.3.176

- Fixed turn `result` messages being dropped when multiple turns complete while a background agent or workflow is running
- Fixed background agent, remote agent, and MCP task state not being restored when resuming a session via the SDK

## 0.3.175

- Updated to parity with Claude Code v2.1.175

## 0.3.174

- SDK consumers now receive the `system/model_fallback` message for all fallback triggers — `overloaded`, `server_error`, and `last_resort` in addition to `model_not_found` and `permission_denied` — and the message's `trigger` field gained the `server_error` and `last_resort` values

## 0.3.173

- Updated to parity with Claude Code v2.1.173

## 0.3.172

- SDK `plugins` option now accepts `skipMcpDiscovery: true` per plugin, so a host that manages a plugin's MCP connections itself can load skills/hooks from the plugin path without the engine re-reading its `.mcp.json`
- Fixed slash-followed-by-whitespace input (e.g. `/ add tests`) being silently dropped instead of treated as a plain prompt

## 0.3.171

- Updated to parity with Claude Code v2.1.171

## 0.3.170

- Added claude-fable-5 model and the fable alias to SDK model types. https://www.anthropic.com/news/claude-fable-5-mythos-5
- Updated to parity with Claude Code v2.1.170

## 0.3.169

- Added an experimental `usage_EXPERIMENTAL_MAY_CHANGE_DO_NOT_RELY_ON_THIS_API_YET()` method on `Query` returning structured session cost, plan rate-limit, and local usage-behaviors data
- Added an `sse` option (`SSEOptions`) to `BrowserQueryOptions` as an alternative to `websocket`, for browser SDK consumers who prefer Server-Sent Events

## 0.3.168

- Updated to parity with Claude Code v2.1.168

## 0.3.167

- Updated to parity with Claude Code v2.1.167

## 0.3.166

- Fixed MCP resource tools not being injected for servers added at runtime via the `mcp_set_servers` control request

## 0.3.165

- Updated to parity with Claude Code v2.1.165

## 0.3.164

- Updated to parity with Claude Code v2.1.164

## 0.3.163

- `stop_task` control requests now return success when the target task is already gone (`not_found` or `not_running`), so SDK clients can reliably prune stale task chips
- Fixed SDK hosts being unable to add builtin MCP servers (e.g. `claude-in-chrome`) via `setMcpServers` when the CLI was launched without them
- Stop and SubagentStop hook events now support `additionalContext` in `hookSpecificOutput`, enabling non-error feedback that continues the turn

## 0.3.162

- Refusal error messages now carry `stop_reason: "refusal"` and `stop_details` on the assistant message and in session transcripts, so SDK consumers can detect refusals without text-matching the error content
- Agent SDK sessions on native builds now default to fast embedded `find`/`grep` search in Bash, matching the interactive CLI, instead of always registering the dedicated Grep/Glob tools. To keep the dedicated tools (e.g. to intercept searches via `canUseTool` or hooks), name them in the `tools` option or reference them in `allowedTools`

## 0.3.161

- The `initialize` control request is now idempotent: a second `initialize` returns the same success payload instead of an `Already initialized` error. `ControlResponse` gains an optional `pending_permission_requests` field, mirroring `ControlErrorResponse`
- `applyFlagSettings` now live-applies `agent` changes: switching the active agent (or passing `null` to reset) takes effect on the next turn in a running session

## 0.3.160

- Fixed SDK hook callbacks swallowing abort signals: aborting during a PostToolUse hook now ends the turn with a final `result` message instead of hanging the calling process

## 0.3.159

- Updated to parity with Claude Code v2.1.159

## 0.3.158

- Updated to parity with Claude Code v2.1.158

## 0.3.157

- Updated to parity with Claude Code v2.1.157

## 0.3.156

- Updated to parity with Claude Code v2.1.156

## 0.3.155

- Updated to parity with Claude Code v2.1.155

## 0.3.154

- Fixed stdio MCP servers being incorrectly restarted on every reconcile pass due to config-equality false positives

## 0.3.153

- Updated to parity with Claude Code v2.1.153

## 0.3.152

- `SessionStart` hooks can now return `reloadSkills: true` to trigger a skill re-scan, and set the session title via `hookSpecificOutput.sessionTitle`
- Added a `MessageDisplay` hook event that lets hooks transform or hide assistant message text as it is displayed

## 0.3.151

- Updated to parity with Claude Code v2.1.151

## 0.3.150

- The `api_retry` system message now reports `error: 'overloaded'` for 529 responses, instead of `'rate_limit'` (which is now reserved for 429). Consumers that handled 529 via `error === 'rate_limit'` should also match `'overloaded'`, or switch to `error_status === 529`.
- Updated to parity with Claude Code v2.1.150

## 0.3.149

- Fixed `options.env` dropping `CLAUDE_AGENT_SDK_VERSION` (used for `User-Agent` and telemetry) when a custom environment is supplied, and corrected the `Options.env` docs to state that the value replaces the subprocess environment rather than merging with `process.env`

## 0.3.148

- Updated to parity with Claude Code v2.1.148

## 0.3.147

- Updated to parity with Claude Code v2.1.147

## 0.3.146

- Updated to parity with Claude Code v2.1.146

## 0.3.145

- Updated to parity with Claude Code v2.1.145

## 0.3.144

- Assistant messages and `StopFailure` hooks now report `error: 'model_not_found'` when the selected model doesn't exist or isn't available, instead of the generic `'invalid_request'`. The `api_error_status` field on result messages is now documented.
- Added `@anthropic-ai/claude-agent-sdk/extract` export for `bun build --compile` consumers: import the platform native binary with `with { type: 'file' }`, call `extractFromBunfs(binPath)` to copy it out of the compiled executable's virtual filesystem, and pass the result to `options.pathToClaudeCodeExecutable`

## 0.3.143

- `@anthropic-ai/sdk` and `@modelcontextprotocol/sdk` are now `peerDependencies` instead of `dependencies`. Runtime is unaffected (both are bundled); npm/bun/pnpm auto-install them. yarn classic users should add them explicitly for full TypeScript type resolution

## 0.3.142

- **Breaking:** Removed the v2 session API (`unstable_v2_createSession`, `unstable_v2_resumeSession`, `unstable_v2_prompt`, `SDKSession`, `SDKSessionOptions`), deprecated since 0.2.133. Use `query()` — pass an `AsyncIterable<SDKUserMessage>` for multi-turn, or `options.resume` to continue a session.
- **Breaking:** MCP servers now connect in the background by default; sessions start immediately and slow servers report `status: "pending"` in `init` until ready. Set `MCP_CONNECTION_NONBLOCKING=0` to restore the old behavior of waiting up to 5s before the first query, or mark a server `alwaysLoad: true` to require it in turn 1.
- **Breaking:** Headless and SDK sessions now use Task tools (`TaskCreate` / `TaskUpdate` / `TaskGet` / `TaskList`) instead of `TodoWrite`, deprecated since 0.2.136. Tool consumers should accumulate by task ID instead of replacing a snapshot list.
- Surfaced `request_id`, `subagent_type`, and `task_description` on SDK message types and task system events
- Headless `--sdk-url` sessions now exit non-zero with a stderr diagnostic when the remote transport closes permanently (401/403/404 or WS permanent close), instead of silently exiting 0

## 0.2.141

- `TaskCreateInput`, `TaskCreateOutput`, `TaskGetInput`, `TaskGetOutput`, `TaskUpdateInput`, `TaskUpdateOutput`, `TaskListInput`, and `TaskListOutput` types are now exported from `@anthropic-ai/claude-agent-sdk/sdk-tools` and included in the `ToolInputSchemas`/`ToolOutputSchemas` unions
- Aligned `@anthropic-ai/sdk` dependency to ^0.93.0

## 0.2.140

- Updated to parity with Claude Code v2.1.140

## 0.2.139

- Updated to parity with Claude Code v2.1.139

## 0.2.138

- Updated to parity with Claude Code v2.1.138

## 0.2.137

- Updated to parity with Claude Code v2.1.137

## 0.2.136

- Added `resolveSettings()` (alpha) to inspect effective merged settings without spawning the Claude CLI; reads MDM (plist/HKLM/HKCU) for parity with CLI startup
- Deprecated `TodoWrite` tool — future versions will switch to Task tools (`TaskCreate`, `TaskGet`, `TaskUpdate`, `TaskList`)

## 0.2.135

- Updated to parity with Claude Code v2.1.135

## 0.2.134

- Updated to parity with Claude Code v2.1.134

## 0.2.133

- Deprecated the unstable V2 session API (`unstable_v2_createSession` / `unstable_v2_resumeSession` / `unstable_v2_prompt`) — use `query()` instead
- Deprecated passing `'Skill'` in `allowedTools` — use the `skills` option instead
- Updated to parity with Claude Code v2.1.133

## 0.2.132

- Documented `applyFlagSettings()` in the TypeScript Agent SDK reference and added support for `null` on top-level keys to clear flag-settings overrides
- Updated to parity with Claude Code v2.1.132

## 0.2.131

- Updated to parity with Claude Code v2.1.131

## 0.2.130

- Updated to parity with Claude Code v2.1.130

## 0.2.129

- Updated to parity with Claude Code v2.1.129

## 0.2.128

- Updated to parity with Claude Code v2.1.128

## 0.2.127

- Updated to parity with Claude Code v2.1.127

## 0.2.126

- Added `origin` to result messages (`SDKResultSuccess` / `SDKResultError`) — forwards the triggering message's `SDKMessageOrigin` so consumers can distinguish user-prompted results from `task-notification` followups

## 0.2.125

- Updated to parity with Claude Code v2.1.125

## 0.2.124

- Updated to parity with Claude Code v2.1.124

## 0.2.123

- Updated to parity with Claude Code v2.1.123

## 0.2.122

- Updated to parity with Claude Code v2.1.122

## 0.2.121

- Added `updatedToolOutput` to `PostToolUseHookSpecificOutput` for replacing tool output on all tools. `updatedMCPToolOutput` is deprecated.

## 0.2.120

- Added `skills` option (`string[] | 'all'`) to control which Skills are loaded into the main session, matching the Python SDK

## 0.2.119

- Added `forwardSubagentText` option to stream subagent text deltas to SDK consumers
- `excludeDynamicSections` now keeps static auto-memory instructions in the cacheable system-prompt block; only the per-user memory directory path and per-machine environment values are relocated to the first user message
- Long-running SDK sessions now reconnect claude.ai-proxied MCP servers after a transport-stream abort
- `SessionStore.append()` failures are now retried up to 3 times with short backoff before the batch is dropped and `mirror_error` is emitted

## 0.2.118

- Added `Options.managedSettings` for embedders to pass policy-tier settings to the spawned CLI in-memory, honored below IT-controlled managed sources

## 0.2.117

- Updated to parity with Claude Code v2.1.117

## 0.2.116

- Updated to parity with Claude Code v2.1.116

## 0.2.115

- Updated to parity with Claude Code v2.1.115

## 0.2.114

- Updated to parity with Claude Code v2.1.114

## 0.2.113

- Changed the SDK to spawn a native Claude Code binary (via a per-platform optional dependency) instead of bundled JavaScript
- Added `sessionStore` option (alpha) to `query()` and session helpers for mirroring session transcripts to external storage, with `SessionStore`/`SessionKey`/`SessionStoreEntry` types, `InMemorySessionStore` reference implementation, and `importSessionToStore()` for migrating existing sessions
- Added `deleteSession()` for removing a session from disk or a `SessionStore`
- Added `SDKMirrorErrorMessage` (`subtype: 'mirror_error'`) to the `SDKMessage` union — emitted when a `sessionStore.append()` batch fails
- **Breaking**: `options.env` once again replaces `process.env` for the CLI subprocess instead of overlaying it. To add or override individual variables, pass `env: { ...process.env, MY_VAR: "x" }`
- Added `title` option to `query()` — sets the session title and skips auto-generation
- Added OpenTelemetry trace context propagation — the caller's active trace context is forwarded to the CLI subprocess so spans parent under your distributed trace

## 0.2.112

- Updated to parity with Claude Code v2.1.112

## 0.2.111

- Opus 4.7 is now available! This version of the SDK is required to use it.
- `mcp_set_servers` control request: remote (http/sse) server entries can now carry per-tool `permission_policy` values, which are applied to the session's allow/deny rules
- `startup()` and `WarmQuery` are now part of the public TypeScript API
- Changed `options.env` to overlay the inherited `process.env` instead of replacing it

## 0.2.110

- Fixed `unstable_v2_createSession` not respecting `cwd`, `settingSources`, and `allowDangerouslySkipPermissions` options
- Added optional `shouldQuery` field to `SDKUserMessage` — set to `false` to append a user message without triggering an assistant turn; fixed `shouldQuery: false` messages incorrectly triggering auto-title generation, prompt suggestions, and `UserPromptSubmit` hooks
- Auto session-title generation now respects `CLAUDE_CODE_DISABLE_NONESSENTIAL_TRAFFIC` and `CLAUDE_CODE_DISABLE_TERMINAL_TITLE`

## 0.2.109

- Updated to parity with Claude Code v2.1.109

## 0.2.108

- `SDKStatus` now includes `'requesting'`; when `includePartialMessages` is enabled, a `{type:'system', subtype:'status', status:'requesting'}` message is emitted before each API request in the stream

## 0.2.107

- Updated to parity with Claude Code v2.1.107

## 0.2.106

- Updated to parity with Claude Code v2.1.106

## 0.2.105

- Added `system/memory_recall` event and `memory_paths` on `system/init` for SDK renderers to surface memory operations
- Fixed `error_max_structured_output_retries` being emitted when the final retry attempt succeeded, discarding valid structured output

## 0.2.102

- Updated to parity with Claude Code v2.1.102

## 0.2.101

- Security: bumped `@anthropic-ai/sdk` to `^0.81.0` and `@modelcontextprotocol/sdk` to `^1.29.0` to resolve GHSA-5474-4w2j-mq4c and transitive hono advisories
- Fixed resume-session temp directory leaking on Windows when subprocess file handles weren't released before cleanup, and on macOS/APFS when `await using` disposal raced its own cleanup callback
- Fixed `MaxListenersExceededWarning` when running 11+ concurrent `query()` calls

## 0.2.100

- Updated to parity with Claude Code v2.1.100

## 0.2.99

- Updated to parity with Claude Code v2.1.99

## 0.2.98

- Updated to parity with Claude Code v2.1.98

## 0.2.97

- Updated to parity with Claude Code v2.1.97

## 0.2.96

- Updated to parity with Claude Code v2.1.96

## 0.2.95

- Updated to parity with Claude Code v2.1.95

## 0.2.94

- Fixed `getContextUsage()` to include agents passed via `options.agents` in the `agents` breakdown
- Fixed CJK and other multibyte text being corrupted with U+FFFD in stream-json input/output when chunk boundaries split a UTF-8 sequence
- Fixed MCP server child processes not being cleaned up when an SDK `query()` session ends
- Fixed a failed error-report write crashing the SDK process with `unhandledRejection`
- Updated to parity with Claude Code v2.1.94

## 0.2.93

- Updated to parity with Claude Code v2.1.93

## 0.2.92

- Updated to parity with Claude Code v2.1.92

## 0.2.91

- Added optional `terminal_reason` field to result messages, exposing why the query loop terminated (`completed`, `aborted_tools`, `max_turns`, `blocking_limit`, etc.)
- Added `'auto'` to the public `PermissionMode` type
- Changed `sandbox` option to default `failIfUnavailable` to `true` when `enabled: true` is passed — `query()` will emit an error result and exit if sandbox dependencies are missing, instead of silently running unsandboxed. Set `failIfUnavailable: false` to allow graceful degradation.
- Updated to parity with Claude Code v2.1.91

## 0.2.90

- Updated to parity with Claude Code v2.1.90

## 0.2.89

- Added `startup()` to pre-warm the CLI subprocess before `query()`, making the first query ~20x faster when startup cost can be paid upfront
- Added `includeSystemMessages` option to `getSessionMessages()` to optionally include system messages in session history
- Added `listSubagents()` and `getSubagentMessages()` functions to retrieve subagent conversation history from sessions
- Added `includeHookEvents` option to enable hook lifecycle messages (`hook_started`, `hook_progress`, `hook_response`) for all hook event types
- Fixed `ERR_STREAM_WRITE_AFTER_END` errors when single-turn queries with SDK MCP servers or hooks have control responses arriving after the result message
- Fixed Zod v4 field `.describe()` metadata being dropped from `createSdkMcpServer` tool schemas
- Fixed `side_question` returning null on resume before the first turn completes
- Fixed `settingSources` empty array causing `--setting-sources ""` to consume the next CLI flag
- Fixed error result messages (`error_during_execution`, `error_max_turns`, `error_max_budget_usd`) to correctly set `is_error: true` with descriptive messages
- Fixed MCP servers getting permanently stuck in a failed state after a connection race — they now retry on the next message

## 0.2.87

- Updated to parity with Claude Code v2.1.87

## 0.2.86

- Added `getContextUsage()` control method to retrieve a breakdown of context window usage by category
- Made `session_id` optional in `SDKUserMessage` type — callers no longer need to provide a session ID when sending user messages, as the SDK assigns one automatically
- Fixed TypeScript types resolving to `any` by adding `@anthropic-ai/sdk` and `@modelcontextprotocol/sdk` as dependencies
- Updated to parity with Claude Code v2.1.86

## 0.2.85

- Added `reloadPlugins()` SDK method to reload plugins and receive refreshed commands, agents, and MCP server status
- Fixed PreToolUse hooks with `permissionDecision: "ask"` being ignored in SDK mode
- Updated to parity with Claude Code v2.1.85

## 0.2.84

- Added `taskBudget` option for API-side token budget awareness, allowing the model to pace tool use within a token limit
- Added `enableChannel()` method and `capabilities` field on `McpServerStatus` for SDK-driven MCP channel activation
- Exported `EffortLevel` type (`'low' | 'medium' | 'high' | 'max'`) for consumers to reference effort values directly
- Fixed showing "[Request interrupted by user]" for errors that were not caused by user interruption
- Updated to parity with Claude Code v2.1.84

## 0.2.83

- Added `seed_read_state` control subtype to seed `readFileState` with `{path, mtime}` so `Edit` works after the originating `Read` was removed from context
- Changed `session_state_changed` events to opt-in: set `CLAUDE_CODE_EMIT_SESSION_STATE_EVENTS=1` to receive them
- Updated to parity with Claude Code v2.1.83

## 0.2.82

- Updated to parity with Claude Code v2.1.82

## 0.2.81

- Fixed `canUseTool` not providing a working `addRules` suggestion when a write under `.claude/skills/{name}/` hits the bypass-immune safety check
- Updated to parity with Claude Code v2.1.81

## 0.2.80

- Fixed `getSessionMessages()` dropping parallel tool results — sessions with parallel tool calls now return all tool_use/tool_result pairs
- Updated to parity with Claude Code v2.1.80

## 0.2.79

- Added `'resume'` to the `ExitReason` type for distinguishing resume-triggered session ends in hooks
- Updated to parity with Claude Code v2.1.79

## 0.2.78

- Updated to parity with Claude Code v2.1.78

## 0.2.77

- Added `api_retry` system messages when retrying transient API errors, exposing attempt count, max retries, delay, and error status
- Updated to parity with Claude Code v2.1.77

## 0.2.76

- Added `forkSession(sessionId, opts?)` for branching conversations from a point
- Added `cancel_async_message` control subtype to drop a queued user message by UUID before execution
- Added `planFilePath` field to `ExitPlanMode` tool input for hooks and SDK consumers
- Added MCP elicitation hook types and `SDKElicitationCompleteMessage` system message for handling MCP server input requests programmatically
- Updated to parity with Claude Code v2.1.76

## 0.2.75

- Added `tag` and `createdAt` fields to `SDKSessionInfo`
- Added `getSessionInfo(sessionId, opts?)` for single-session metadata lookup
- Added `offset` option to `listSessions` for pagination
- Added `tagSession(sessionId, tag, opts?)` for tagging session files
- Added `queued_to_running` status to `AgentToolOutput` — returned when `Agent({resume})` targets a still-running agent
- Improved error messages when the Claude Code subprocess returns an error result — the SDK now surfaces the actual error text instead of a generic "process exited with code 1"
- Updated to parity with Claude Code v2.1.75

## 0.2.74

- Added `renameSession(sessionId, title, opts?)` for renaming session files
- Fixed `import type` from `@anthropic-ai/claude-agent-sdk/sdk-tools` failing under NodeNext/Bundler module resolution (missing exports map entry since v0.2.69)
- Fixed skills with `user-invocable: false` being included in `supportedCommands()` and the `system:init` message's `slash_commands` / `skills` lists
- Updated to parity with Claude Code v2.1.74

## 0.2.73

- Fixed `options.env` being overridden by the `~/.claude/settings.json` env block when not using `user` as a `settingSources` option
- Updated to parity with Claude Code v2.1.73

## 0.2.72

- Added `agentProgressSummaries` option to enable periodic AI-generated progress summaries for running subagents (foreground and background), emitted on `task_progress` events via the new `summary` field
- Added `getSettings()` `applied` section with runtime-resolved `model` and `effort` values
- Fixed `toggleMcpServer` and `reconnectMcpServer` failing with "Server not found" for servers passed via `query({mcpServers})`
- Updated to parity with Claude Code v2.1.72

## 0.2.71

- Updated to parity with Claude Code v2.1.71

## 0.2.70

- Fixed `type: "http"` MCP servers failing with HTTP 406 "Not Acceptable" on Streamable HTTP servers that strictly enforce the `Accept: application/json, text/event-stream` header
- Changed `AgentToolInput.subagent_type` to optional — defaults to the `general-purpose` agent when omitted
- Updated to parity with Claude Code v2.1.70

## 0.2.69

- Added `toolConfig.askUserQuestion.previewFormat` option to configure the content format (`'markdown'` or `'html'`) for the `preview` field on AskUserQuestion tool options. The `preview` field and `annotations` output are now exposed in the public SDK types.
- Added `supportsFastMode` field to `ModelInfo` indicating whether a model supports fast mode
- Added `agent_id` (for subagents) and `agent_type` (for subagents and `--agent`) fields to hook events
- Fixed SDK-mode MCP servers (registered via `sdkMcpServers` in the `initialize` control request) getting disconnected when background plugin installation refreshes project MCP config
- Fixed breaking change: `system:init` and `result` events now emit `'Task'` as the Agent tool name again (reverted from `'Agent'`, which was an unintentional breaking change in a patch release). The wire name will migrate to `'Agent'` in the next minor release.
- Fixed control responses with malformed `updatedPermissions` from SDK hosts blocking tool calls with a ZodError; the invalid field is now stripped and a warning is logged instead.
- Improved memory usage of `getSessionMessages()` for large sessions with compacted history

## 0.2.68

- Updated to parity with Claude Code v2.1.68

## 0.2.66

- Updated to parity with Claude Code v2.1.66

## 0.2.63

- SDK: Fixed `pathToClaudeCodeExecutable` failing when set to a bare command name (e.g., `"claude"`) that should resolve via PATH
- Added `supportedAgents()` method to the Query interface to view available subagents
- Fixed MCP replacement tools being incorrectly denied in subagents when using unprefixed MCP tool names

## 0.2.61

- Updated to parity with Claude Code v2.1.61

## 0.2.59

- Added `getSessionMessages()` function for reading a session's conversation history from its transcript file, with support for pagination via `limit` and `offset` options

## 0.2.58

- Updated to parity with Claude Code v2.1.58

## 0.2.56

- Updated to parity with Claude Code v2.1.56

## 0.2.55

- Updated to parity with Claude Code v2.1.55

## 0.2.54

- Updated to parity with Claude Code v2.1.54

## 0.2.53

- Added `listSessions()` for discovering and listing past sessions with light metadata

## 0.2.52

- Updated to parity with Claude Code v2.1.52

## 0.2.51

- Updated to parity with Claude Code v2.1.51
- Fixed SDK crashing with `ReferenceError` when used inside compiled Bun binaries (`bun build --compile`)
- Fixed unbounded memory growth in long-running SDK sessions caused by message UUID tracking never evicting old entries
- Fixed local slash command output not being returned to SDK clients
- Added `task_progress` events for real-time background agent progress reporting with cumulative usage metrics, tool counts, and duration
- Fixed `session.close()` in the v2 session API killing the subprocess before it could persist session data, which broke `resumeSession()`

## 0.2.50

- Updated to parity with Claude Code v2.1.50

## 0.2.49

- Updated to parity with Claude Code v2.1.49
- SDK model info now includes `supportsEffort`, `supportedEffortLevels`, and `supportsAdaptiveThinking` fields so consumers can discover model capabilities.
- Permission suggestions are now populated when safety checks trigger an ask response, enabling SDK consumers to display permission options.
- Added `ConfigChange` hook event that fires when configuration files change during a session, enabling enterprise security auditing and optional blocking of settings changes.

## 0.2.47

- Updated to parity with Claude Code v2.1.47
- Added `promptSuggestion()` method on `Query` to request prompt suggestions based on the current conversation context
- Added `tool_use_id` field to `task_notification` events for correlating task completions with originating tool calls

## 0.2.46

- Updated to parity with Claude Code v2.1.46

## 0.2.45

- Added support for Claude Sonnet 4.6
- Added `task_started` system message to the SDK stream, emitted when subagent tasks are registered
- Fixed `Session.stream()` returning prematurely when background subagents are still running, by holding back intermediate result messages until all tasks complete
- Improved memory usage for shell commands that produce large output — RSS no longer grows unboundedly with command output size

## 0.2.44

- Updated to parity with Claude Code v2.1.44

## 0.2.43

- Updated to parity with Claude Code v2.1.43

## 0.2.42

- Updated to parity with Claude Code v2.1.42

## 0.2.41

- Updated to parity with Claude Code v2.1.41

## 0.2.40

- Updated to parity with Claude Code v2.1.40

## 0.2.39

- Updated to parity with Claude Code v2.1.39

## 0.2.38

- Updated to parity with Claude Code v2.1.38

## 0.2.37

- Updated to parity with Claude Code v2.1.37

## 0.2.36

- Updated to parity with Claude Code v2.1.36

## 0.2.35

- Updated to parity with Claude Code v2.1.35

## 0.2.34

- Updated to parity with Claude Code v2.1.34

## 0.2.33

- Added `TeammateIdle` and `TaskCompleted` hook events with corresponding `TeammateIdleHookInput` and `TaskCompletedHookInput` types
- Added `sessionId` option to specify a custom UUID for conversations instead of auto-generated ones
- Updated to parity with Claude Code v2.1.33

## 0.2.32

- Updated to parity with Claude Code v2.1.32

## 0.2.31

- Added `stop_reason` field to `SDKResultSuccess` and `SDKResultError` to indicate why the model stopped generating

## 0.2.30

- Added `debug` and `debugFile` options for programmatic control of debug logging
- Added optional `pages` field to `FileReadToolInput` for reading specific PDF page ranges
- Added `parts` output type to `FileReadToolOutput` for page-extracted PDF results
- Fixed "(no content)" placeholder messages being included in SDK output

## 0.2.29

- Updated to parity with Claude Code v2.1.29

## 0.2.27

- Added optional `annotations` support to the `tool()` helper function for specifying MCP tool hints (readOnlyHint, destructiveHint, openWorldHint, idempotentHint)
- Fixed `mcpServerStatus()` to include tools from SDK and dynamically-added MCP servers
- Updated to parity with Claude Code v2.1.27

## 0.2.25

- Updated to parity with Claude Code v2.1.25

## 0.2.23

- Fixed structured output validation errors not being reported correctly
- Updated to parity with Claude Code v2.1.23

## 0.2.22

- Fixed structured outputs to handle empty assistant messsages
- Updated to parity with Claude Code v2.1.22

## 0.2.21

- Added `config`, `scope`, and `tools` fields to `McpServerStatus` for richer server introspection
- Added `reconnectMcpServer()` and `toggleMcpServer()` methods for managing MCP server connections
- Added `disabled` status to `McpServerStatus`
- Fixed PermissionRequest hooks not being executed in SDK mode (e.g., VS Code extension)
- Updated to parity with Claude Code v2.1.21

## 0.2.20

- Added support for loading CLAUDE.md files from directories specified via `additionalDirectories` option (requires setting `CLAUDE_CODE_ADDITIONAL_DIRECTORIES_CLAUDE_MD=1` in the `env` option)
- Added `CLAUDE_CODE_ENABLE_TASKS` env var, set to `true` to opt into the new task system
- Updated to parity with Claude Code v2.1.20

## 0.2.19

- Added `CLAUDE_CODE_ENABLE_TASKS` env var, set to `true` to opt into the new task system

## 0.2.17

- Updated to parity with Claude Code v2.1.17

## 0.2.16

- Updated to parity with Claude Code v2.1.16

## 0.2.15

- Added notification hook support
- Added `close()` method to Query interface for forcefully terminating running queries
- Updated to parity with Claude Code v2.1.15

## 0.2.14

- Updated to parity with Claude Code v2.1.14

## 0.2.12

- Updated to parity with Claude Code v2.1.12

## 0.2.11

- Updated to parity with Claude Code v2.1.11

## 0.2.10

- Added `skills` and `maxTurns` configuration options to custom agent definitions.

## 0.2.9

- Updated to parity with Claude Code v2.1.9

## 0.2.8

- Updated to parity with Claude Code v2.1.8

## 0.2.7

- Updated to parity with Claude Code v2.1.7

## 0.2.6

- Updated to parity with Claude Code v2.1.6
- Added `claudeCodeVersion` field to `package.json` for programmatically determining compatible CLI version

## 0.2.5

- Updated to parity with Claude Code v2.1.5

## 0.2.4

- Updated to parity with Claude Code v2.1.4

## 0.2.3

- Updated to parity with Claude Code v2.1.3

## 0.2.0 (2026-01-07)

- Added `error` field to `McpServerStatus` for failed MCP server connections
- Updated to parity with Claude Code v2.1.0

## 0.1.77 (2026-01-05)

- Updated to parity with Claude Code v2.0.78

## 0.1.75

- Updated to parity with Claude Code v2.0.75

## 0.1.74

- Updated to parity with Claude Code v2.0.74

## 0.1.73

- Fixed a bug where Stop hooks would not consistently run due to `Stream closed` error
- Updated to parity with Claude Code v2.0.73

## 0.1.72

- Fixed `/context` command not respecting custom system prompts
- Fixed non-streaming single-turn queries to close immediately on first result instead of waiting for inactivity timeout
- Changed V2 session API method `receive()` to `stream()` for consistency with Anthropic SDK patterns
- Updated to parity with Claude Code v2.0.72

## 0.1.71

- Added zod `^4.0.0` as peer dependency option in addition to zod `^3.24.1`
- Added support for AskUserQuestion tool. If using `tools` option, enable by including `'AskUserQuestion'` in list
- Fixed visible console window appearing when spawning Claude subprocess on Windows
- Fixed spawn message being sent to stderr callback (anthropics/claude-agent-sdk-typescript#45)
- Updated to parity with Claude Code v2.0.71

## 0.1.69

- Updated to parity with Claude Code v2.0.69

## 0.1.68

- Fixed a bug where disallowed MCP tools were visible to the model
- Updated to parity with Claude Code v2.0.68

## 0.1.67

- Updated to parity with Claude Code v2.0.67

## 0.1.66

- Fixed project MCP servers from `.mcp.json` not being available when `settingSources` includes `project`
- Updated to parity with Claude Code v2.0.66

## 0.1.65

- Updated to parity with Claude Code v2.0.66

## 0.1.64

- Fixed issues where SDK MCP servers, hooks, or canUseTool callbacks could fail when stdin was closed too early after the first result
- Updated to parity with Claude Code v2.0.64

## 0.1.63

- Updated to parity with Claude Code v2.0.63

## 0.1.61

- Updated to parity with Claude Code v2.0.61

## 0.1.60

- Updated to parity with Claude Code v2.0.60

## 0.1.59

- Updated to parity with Claude Code v2.0.59

## 0.1.58

- Updated to parity with Claude Code v2.0.58
- Added `betas` option to enable beta features. Currently supports `'context-1m-2025-08-07'` for 1M token context window on Sonnet 4/4.5. See https://platform.claude.com/docs/en/api/beta-headers for more details.

## 0.1.57

- Updated to parity with Claude Code v2.0.57
- Added `tools` option to specify the exact set of built-in tools available to the agent. Use `tools: ['Bash', 'Read', 'Edit']` for a strict allowlist, `tools: []` to disable all built-in tools, or `tools: { type: 'preset', preset: 'claude_code' }` for all default tools. Omitting this option preserves existing behavior where all built-in tools are available (and can be filtered with `disallowedTools`).

## 0.1.56

- Updated to parity with Claude Code v2.0.56

## 0.1.55

- Update to parity with Claude Code v2.0.55

## 0.1.54

- Updated to parity with Claude Code v2.0.54
- Added experimental v2 session APIs (`unstable_v2_createSession`, `unstable_v2_resumeSession`, `unstable_v2_prompt`) for simpler multi-turn conversations
- Fixed a bug where ExitPlanMode tool input was empty

## 0.1.53

- Updated to parity with Claude Code v2.0.53

## 0.1.52

- Updated to parity with Claude Code v2.0.52

## 0.1.51

- Updated to parity with Claude Code v2.0.51
- Added support for Opus 4.5! https://www.anthropic.com/news/claude-opus-4-5

## 0.1.50

- Updated to parity with Claude Code v2.0.50

## 0.1.49

- Updated to parity with Claude Code v2.0.49

## 0.1.47

- Updated to parity with Claude Code v2.0.47
- Add `error` field to some messages

## 0.1.46

- Updated to parity with Claude Code v2.0.46

## 0.1.45

- Add support for Microsoft Foundry! See https://code.claude.com/docs/en/azure-ai-foundry
- Structured outputs support. Agents can now return validated JSON matching your schema. See https://platform.claude.com/docs/en/agent-sdk/structured-outputs.
- Updated to parity with Claude Code v2.0.45

## 0.1.44

- Updated to parity with Claude Code v2.0.44

## 0.1.43

- Updated to parity with Claude Code v2.0.43

## 0.1.42

- Updated to parity with Claude Code v2.0.42

## 0.1.39

- Updated to parity with Claude Code v2.0.41

## 0.1.37

- Updated to parity with Claude Code v2.0.37

## 0.1.36

- Updated to parity with Claude Code v2.0.36

## 0.1.35

- Updated to parity with Claude Code v2.0.35

## 0.1.34

- Updated to parity with Claude Code v2.0.34

## 0.1.33

- Updated to parity with Claude Code v2.0.33

## 0.1.31

- Updated to parity with Claude Code v2.0.32

## 0.1.30

- Added --max-budget-usd flag
- Fixed a bug where hooks were sometimes failing in stream mode
- Updated to parity with Claude Code v2.0.31

## 0.1.29

- Updated to parity with Claude Code v2.0.29

## 0.1.28

- Updated to parity with Claude Code v2.0.28
- Fixed a bug where custom tools were timing out after 30 seconds instead of respecting `MCP_TOOL_TIMEOUT` (anthropics/claude-agent-sdk-typescript#42)

## 0.1.27

- Updated to parity with Claude Code v2.0.27
- Added `plugins` field to `Options`

## 0.1.26

- Updated to parity with Claude Code v2.0.26

## 0.1.25

- Updated to parity with Claude Code v2.0.25
- Fixed a bug where project-level skills were not loading when `'project'` settings source was specified
- Added `skills` field to `SDKSystemMessage` with list of available skills
- Fixed a bug where some exported types were not importing correctly (anthropics/claude-agent-sdk-typescript#39)

## 0.1.22

- Updated to parity with Claude Code v2.0.22

## 0.1.21

- Updated to parity with Claude Code v2.0.21

## 0.1.20

- Updated to parity with Claude Code v2.0.20

## 0.1.19

- Updated to parity with Claude Code v2.0.19

## 0.1.17

- Updated to parity with Claude Code v2.0.18

## 0.1.16

- Updated to parity with Claude Code v2.0.17

## 0.1.15

- Updated to parity with Claude Code v2.0.15
- Updated `env` type to not use Bun `Dict` type
- Startup performance improvements when using multiple SDK MCP servers

## 0.1.14

- Updated to parity with Claude Code v2.0.14

## 0.1.13

- Updated to parity with Claude Code v2.0.13

## 0.1.12

- Updated to parity with Claude Code v2.0.12
- Increased SDK MCP channel closure timeout to 60s, addressing anthropics/claude-agent-sdk-typescript#15

## 0.1.11

- Updated to parity with Claude Code v2.0.11

## 0.1.10

- Updated to parity with Claude Code v2.0.10
- Added zod ^3.24.1 as peer dependency

## 0.1.9

- Fixed a bug where system prompt was sometimes not getting set correctly: anthropics/claude-agent-sdk-typescript#8

## 0.1.3

- Updated to parity with Claude Code v2.0.1

## 0.1.0

- **Merged prompt options**: The `customSystemPrompt` and `appendSystemPrompt` fields have been merged into a single `systemPrompt` field for simpler configuration
- **No default system prompt**: The Claude Code system prompt is no longer included by default, giving you full control over agent behavior. To use the Claude Code system prompt, explicitly set:
- **No filesystem settings by default**: Settings files (`settings.json`, `CLAUDE.md`), slash commands, and subagents are no longer loaded automatically. This ensures SDK applications have predictable behavior independent of local filesystem configurations
- **Explicit settings control**: Use the new `settingSources` field to specify which settings locations to load: `["user", "project", "local"]`
- **Programmatic subagents**: Subagents can now be defined inline in code using the `agents` option, enabling dynamic agent creation without filesystem dependencies. [Learn more](https://platform.claude.com/docs/en/agent-sdk/subagents)
- **Session forking**: Resume sessions with the new `forkSession` option to branch conversations and explore different approaches from the same starting point. [Learn more](https://platform.claude.com/docs/en/agent-sdk/sessions)
- **Granular settings control**: The `settingSources` option gives you fine-grained control over which filesystem settings to load, improving isolation for CI/CD, testing, and production deployments
- Comprehensive documentation now available in the [API Guide](https://platform.claude.com/docs/en/agent-sdk/overview)
- New guides for [Custom Tools](https://platform.claude.com/docs/en/agent-sdk/custom-tools), [Permissions](https://platform.claude.com/docs/en/agent-sdk/permissions), [Session Management](https://platform.claude.com/docs/en/agent-sdk/sessions), and more
- Complete [TypeScript API reference](https://platform.claude.com/docs/en/agent-sdk/typescript)
