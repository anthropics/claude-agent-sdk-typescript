import type { SDKMessage as PublishedSDKMessage } from '@anthropic-ai/claude-agent-sdk'
import type { UUID } from 'node:crypto'

/** Progress of a host-sent SDKUserMessage, covering the four states in #559. */
export type SDKCommandLifecycleMessage = {
  type: 'command_lifecycle'
  /** The uuid of the SDKUserMessage sent by the host. */
  command_uuid: string
  /**
   * queued: Claude Code accepted the message into the queue.
   * started: Processing began.
   * completed: Processing finished normally.
   * cancelled: The command was cancelled before or during processing.
   */
  state: 'queued' | 'started' | 'completed' | 'cancelled'
  /** Optional idle indicator on cancellation. #559 does not define its scope. */
  idle?: boolean
  uuid: UUID
  session_id: string
  written_at?: string
}

/** Emitted when the session title changes, for example on a forked session. */
export type SDKSessionTitleChangedMessage = {
  type: 'system'
  subtype: 'session_title_changed'
  title: string
  uuid: UUID
  session_id: string
  written_at?: string
}

export type SDKMessage =
  | PublishedSDKMessage
  | SDKCommandLifecycleMessage
  | SDKSessionTitleChangedMessage
