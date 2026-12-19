import { query } from "@anthropic-ai/claude-agent-sdk";
import assert from "node:assert/strict";
import { spawn } from "node:child_process";
import { once } from "node:events";
import { test } from "node:test";
import { setTimeout as delay } from "node:timers/promises";
import { guardProcessExit } from "./guardProcessExit.js";

test(
  "close only forwards SIGTERM when it ends the child",
  {
    skip: process.platform === "win32",
    timeout: 15_000,
  },
  async (t) => {
    // This child stays alive after stdin closes and exits on SIGTERM.
    const child = spawn(
      process.execPath,
      ["-e", "setTimeout(() => {}, 20000)"],
      {
        stdio: ["pipe", "pipe", "inherit"],
      },
    );
    const exited = once(child, "exit");
    const kill = child.kill.bind(child);
    t.after(() => {
      if (child.exitCode === null && child.signalCode === null) kill("SIGKILL");
    });

    const signals: NodeJS.Signals[] = [];
    const guarded = guardProcessExit(child);
    // Observe calls that reach the underlying spawner.
    child.kill = (signal) => {
      if (typeof signal === "string") signals.push(signal);
      return kill(signal);
    };

    const session = query({
      prompt: "unused",
      options: {
        pathToClaudeCodeExecutable: process.execPath,
        spawnClaudeCodeProcess: () => guarded,
      },
    });
    session.close();
    assert.deepEqual(await exited, [null, "SIGTERM"]);
    // The SDK schedules escalation five seconds after SIGTERM.
    await delay(5500);
    assert.deepEqual(signals, ["SIGTERM"]);
  },
);
