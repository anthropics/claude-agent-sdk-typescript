import type { Query, SDKSystemMessage } from '@anthropic-ai/claude-agent-sdk'
import type { UUID } from 'node:crypto'
import type {
  SDKCommandLifecycleMessage,
  SDKMessage,
  SDKSessionTitleChangedMessage,
} from '../src/index.ts'

type Equal<A, B> =
  (<T>() => T extends A ? 1 : 2) extends (<T>() => T extends B ? 1 : 2) ? true : false
type Expect<T extends true> = T

async function checkQuery(query: Query) {
  const messages: AsyncIterable<SDKMessage> = query
  for await (const message of messages) {
    checkNarrowing(message)
  }
}

function checkNarrowing(message: SDKMessage) {
  if (message.type === 'command_lifecycle') {
    type Lifecycle = Expect<Equal<typeof message, SDKCommandLifecycleMessage>>
    type States = Expect<Equal<typeof message.state, 'queued' | 'started' | 'completed' | 'cancelled'>>
    type Command = Expect<Equal<typeof message.command_uuid, string>>
    type Id = Expect<Equal<typeof message.uuid, UUID>>
    type Session = Expect<Equal<typeof message.session_id, string>>
    type Idle = Expect<Equal<typeof message.idle, boolean | undefined>>
    type Timestamp = Expect<Equal<typeof message.written_at, string | undefined>>
  }

  if (message.type === 'system' && message.subtype === 'session_title_changed') {
    type TitleChanged = Expect<Equal<typeof message, SDKSessionTitleChangedMessage>>
    type Title = Expect<Equal<typeof message.title, string>>
    type Id = Expect<Equal<typeof message.uuid, UUID>>
    type Session = Expect<Equal<typeof message.session_id, string>>
    type Timestamp = Expect<Equal<typeof message.written_at, string | undefined>>
  }

  if (message.type === 'system' && message.subtype === 'init') {
    type Init = Expect<Equal<typeof message, SDKSystemMessage>>
  }
}

declare const uuid: UUID
const command = { command_uuid: 'cmd', uuid, session_id: 's' }
checkNarrowing({ ...command, type: 'command_lifecycle', state: 'queued' })
checkNarrowing({ ...command, type: 'command_lifecycle', state: 'started' })
checkNarrowing({ ...command, type: 'command_lifecycle', state: 'completed' })
checkNarrowing({
  ...command,
  type: 'command_lifecycle',
  state: 'cancelled',
  idle: true,
  written_at: '2026-12-05T21:54:20.204Z',
})
checkNarrowing({
  type: 'system',
  subtype: 'session_title_changed',
  title: 'first (fork)',
  uuid,
  session_id: 's',
})
