import type { SpawnedProcess } from "@anthropic-ai/claude-agent-sdk";

/** Keep delayed shutdown signals from reaching a custom process after exit. */
export function guardProcessExit(child: SpawnedProcess): SpawnedProcess {
  let exited = false;
  let exitSignal: NodeJS.Signals | null = null;

  child.once("exit", (_code, signal) => {
    exited = true;
    exitSignal = signal;
  });

  return {
    stdin: child.stdin,
    stdout: child.stdout,
    get killed() {
      return child.killed;
    },
    get exitCode() {
      return child.exitCode;
    },
    get signalCode() {
      return child.signalCode ?? exitSignal;
    },
    kill(signal) {
      if (exited || child.exitCode !== null || child.signalCode != null) {
        return false;
      }
      return child.kill(signal);
    },
    on: child.on.bind(child),
    once: child.once.bind(child),
    off: child.off.bind(child),
  };
}
