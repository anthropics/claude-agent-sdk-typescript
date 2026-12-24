# Guard a custom spawner against signals after exit

If your `spawnClaudeCodeProcess` callback returns a wrapper that forwards signals
to another process or service, a delayed `kill` call can reach it after the
child has exited ([#571](https://github.com/anthropics/claude-agent-sdk-typescript/issues/571)).
Wrap the result of your existing spawner before returning it to the SDK.

```ts
import { query } from "@anthropic-ai/claude-agent-sdk";
import { guardProcessExit } from "./guardProcessExit.js";

const session = query({
  prompt: "What does this project do?",
  options: {
    spawnClaudeCodeProcess: (options) => guardProcessExit(mySpawner(options)),
  },
});
```

The guard checks the exit status and listens for the exit event so it also
works with spawners that omit `signalCode`. A successful signal request alone
doesn't prove the child exited. If it ignores SIGTERM, the guard still forwards
SIGKILL.

## Run the tests

From this directory with Node 22:

```sh
npm install --no-save @anthropic-ai/claude-agent-sdk@0.3.353 tsx
node --import tsx --test *.test.ts
```

The integration test uses a local Node child and waits for the SDK's shutdown
timers. It needs no API key and skips Windows because shutdown signals differ.
To reproduce the original failure, return `child` instead of `guarded` in
`close.test.ts` and run it again.
