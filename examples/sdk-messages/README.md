# SDK message narrowing

This type-only example extends the published SDKMessage union from
`@anthropic-ai/claude-agent-sdk@0.3.358` with the two events reported in
[issue #559](https://github.com/anthropics/claude-agent-sdk-typescript/issues/559).
Use the local type to widen the stream while keeping the original query
available for control methods such as `interrupt()`.

```ts
import type { Query } from '@anthropic-ai/claude-agent-sdk'
import type { SDKMessage } from './src/index.ts'

async function observe(query: Query) {
  const messages: AsyncIterable<SDKMessage> = query
  for await (const message of messages) {
    if (message.type === 'command_lifecycle') {
      console.log(message.command_uuid, message.state)
    }
    if (message.type === 'system' && message.subtype === 'session_title_changed') {
      console.log(message.title)
    }
  }
}
```

This annotation leaves the SDK's own `query()` signature unchanged.

Run these commands from this directory.

```sh
npm install
npm run typecheck
```

The [type definitions](src/index.ts) cover the four states reported for
host-sent messages in #559. The [changelog](../../CHANGELOG.md) also mentions
`discarded` and `refused`. Confirm their scope before treating these four
states as exhaustive across all commands.

The cancellation example in #559 includes `idle: true`. The report does
not specify what work counts toward idleness or what omission means.
Keep the field optional and treat an absent value as unknown.
