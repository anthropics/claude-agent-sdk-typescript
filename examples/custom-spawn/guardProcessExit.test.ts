import assert from "node:assert/strict";
import { EventEmitter } from "node:events";
import { PassThrough } from "node:stream";
import { test } from "node:test";
import { guardProcessExit } from "./guardProcessExit.js";

class Child extends EventEmitter {
  stdin = new PassThrough();
  stdout = new PassThrough();
  exitCode: number | null = null;
  signalCode?: NodeJS.Signals;
  killed = false;
  signals: NodeJS.Signals[] = [];

  kill(signal: NodeJS.Signals) {
    this.killed = true;
    this.signals.push(signal);
    return true;
  }
}

test("close skips the delayed SIGKILL after a signal exit without signalCode", () => {
  const child = new Child();
  const process = guardProcessExit(child);
  assert.equal(process.kill("SIGTERM"), true);
  child.emit("exit", null, "SIGTERM");
  assert.equal(process.signalCode, "SIGTERM");
  assert.equal(process.kill("SIGKILL"), false);
  assert.deepEqual(child.signals, ["SIGTERM"]);
});

test("exit status protects the child even before the exit event arrives", () => {
  for (const status of [{ exitCode: 0 }, { signalCode: "SIGTERM" as const }]) {
    const child = new Child();
    const process = guardProcessExit(child);
    Object.assign(child, status);
    assert.equal(process.kill("SIGKILL"), false);
    assert.deepEqual(child.signals, []);
  }
});

test("a child that ignores SIGTERM still receives SIGKILL", () => {
  const child = new Child();
  const process = guardProcessExit(child);
  process.kill("SIGTERM");
  assert.equal(process.kill("SIGKILL"), true);
  assert.deepEqual(child.signals, ["SIGTERM", "SIGKILL"]);
});
