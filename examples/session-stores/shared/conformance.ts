/**
 * SessionStore behavioral conformance suite.
 *
 * Any adapter that passes these 14 checks satisfies the contract the SDK
 * relies on for transcript mirroring, resume, and, for the optional methods it
 * implements, session listing and deletion. The suite is vendored here (rather
 * than imported from the SDK) so the example adapters can be tested standalone
 * without depending on unpublished SDK internals.
 *
 * Works with any runner that has a `test(name, fn)` function: bun:test,
 * Vitest, Jest, or node:test. Import `test` from yours and pass it in:
 *
 *   import { describe, test } from 'vitest'
 *   import { runSessionStoreConformance } from './conformance.ts'
 *
 *   describe('MyStore', () => {
 *     runSessionStoreConformance(async () => new MyStore(...), { test })
 *   })
 *
 * If your adapter implements `listSessionSummaries`, also pass the SDK's
 * `foldSessionSummary`.
 */
import { strict as assert } from 'node:assert'

// Structural copies of the SDK's SessionStore types so this file has zero
// install-time dependencies. The adapters under test import the real types
// from `@anthropic-ai/claude-agent-sdk`; structural typing makes them
// assignable here.
type SessionKey = { projectKey: string; sessionId: string; subpath?: string }
type SessionStoreEntry = { type: string; [k: string]: unknown }
type SessionSummaryEntry = {
  sessionId: string
  mtime: number
  data: Record<string, unknown>
}
type SessionStore = {
  append(key: SessionKey, entries: SessionStoreEntry[]): Promise<void>
  load(key: SessionKey): Promise<SessionStoreEntry[] | null>
  listSessions?(
    projectKey: string,
  ): Promise<Array<{ sessionId: string; mtime: number }>>
  listSessionSummaries?(projectKey: string): Promise<SessionSummaryEntry[]>
  delete?(key: SessionKey): Promise<void>
  listSubkeys?(key: {
    projectKey: string
    sessionId: string
  }): Promise<string[]>
}

export type ConformanceFactory = () => Promise<SessionStore> | SessionStore

export type ConformanceOptions = {
  /** Your runner's `test` function (bun:test, Vitest, Jest, node:test, ...). */
  test: (name: string, fn: () => Promise<void>) => unknown
  /**
   * `foldSessionSummary` from `@anthropic-ai/claude-agent-sdk`. Required when
   * the adapter implements `listSessionSummaries`.
   */
  foldSessionSummary?: (
    prev: SessionSummaryEntry | undefined,
    key: SessionKey,
    entries: SessionStoreEntry[],
    options?: { mtime?: number },
  ) => SessionSummaryEntry
}

const KEY: SessionKey = { projectKey: 'proj', sessionId: 'sess' }

const E = (type: string, extra: Record<string, unknown> = {}) =>
  ({ type, ...extra }) as SessionStoreEntry

/** Sorted-key stringify so deep-equal ignores object-key order (JSONB-safe). */
function canon(v: unknown): string {
  return JSON.stringify(v, (_k, val) =>
    val && typeof val === 'object' && !Array.isArray(val)
      ? Object.fromEntries(
          Object.entries(val as Record<string, unknown>).sort(([a], [b]) =>
            a < b ? -1 : a > b ? 1 : 0,
          ),
        )
      : val,
  )
}

function expectSame(actual: unknown, expected: unknown) {
  assert.equal(canon(actual), canon(expected))
}

/**
 * Registers 14 test cases against the given factory. Call inside a
 * `describe()` block. The factory must return a fresh, isolated store on
 * every call (e.g. unique table name / key prefix).
 *
 * Checks for optional methods pass without asserting anything when the
 * adapter does not implement that method.
 */
export function runSessionStoreConformance(
  makeStore: ConformanceFactory,
  { test, foldSessionSummary }: ConformanceOptions,
) {
  test('append then load returns same entries in same order', async () => {
    const store = await makeStore()
    const entries = [E('a', { n: 1, nested: { x: [1, 2] } }), E('b', { n: 2 })]
    await store.append(KEY, entries)
    expectSame(await store.load(KEY), entries)
  })

  test('load unknown key returns null', async () => {
    const store = await makeStore()
    assert.equal(await store.load(KEY), null)
    assert.equal(await store.load({ ...KEY, subpath: 'subagents/a' }), null)
  })

  test('multiple append calls preserve call order', async () => {
    const store = await makeStore()
    await store.append(KEY, [E('a')])
    await store.append(KEY, [E('b'), E('c')])
    await store.append(KEY, [E('d')])
    expectSame(await store.load(KEY), [E('a'), E('b'), E('c'), E('d')])
  })

  test('append([]) is a no-op', async () => {
    const store = await makeStore()
    // Whether an empty first append makes load() return null or [] is left to
    // the adapter, as in the SDK's InMemorySessionStore.
    await store.append(KEY, [E('a')])
    await store.append(KEY, [])
    expectSame(await store.load(KEY), [E('a')])
  })

  test('subpath keys are stored independently of main', async () => {
    const store = await makeStore()
    await store.append(KEY, [E('main')])
    await store.append({ ...KEY, subpath: 'subagents/x' }, [E('sub')])
    expectSame(await store.load(KEY), [E('main')])
    expectSame(await store.load({ ...KEY, subpath: 'subagents/x' }), [E('sub')])
  })

  test('projectKey isolation', async () => {
    const store = await makeStore()
    const A = { projectKey: 'A', sessionId: 's' }
    const B = { projectKey: 'B', sessionId: 's' }
    await store.append(A, [E('a')])
    await store.append(B, [E('b')])
    expectSame(await store.load(A), [E('a')])
    expectSame(await store.load(B), [E('b')])
  })

  test('listSessions returns sessionIds for project', async () => {
    const store = await makeStore()
    if (!store.listSessions) return
    await store.append({ projectKey: 'P', sessionId: 's1' }, [E('a')])
    await store.append({ projectKey: 'P', sessionId: 's2' }, [E('b')])
    await store.append({ projectKey: 'Q', sessionId: 's3' }, [E('c')])
    const ids = (await store.listSessions('P')).map(s => s.sessionId).sort()
    expectSame(ids, ['s1', 's2'])
    const r = await store.listSessions('P')
    assert.ok(
      r.every(s => s.mtime > 1e12),
      'mtime must be epoch milliseconds',
    )
    expectSame(await store.listSessions('never-seen'), [])
  })

  test('listSessions excludes subagent subpaths', async () => {
    const store = await makeStore()
    if (!store.listSessions) return
    await store.append(
      { projectKey: 'P', sessionId: 's1', subpath: 'subagents/x' },
      [E('sub')],
    )
    const ids = (await store.listSessions('P')).map(s => s.sessionId)
    assert.ok(
      !ids.includes('s1'),
      'a session with only subagent entries must not be listed',
    )
  })

  test('listSessionSummaries reflects incremental fold across appends', async () => {
    const store = await makeStore()
    if (!store.listSessionSummaries) return
    assert.ok(
      foldSessionSummary,
      'adapter implements listSessionSummaries: pass foldSessionSummary from ' +
        '@anthropic-ai/claude-agent-sdk to runSessionStoreConformance',
    )
    const key = { projectKey: 'P', sessionId: 's1' }
    const first = [
      E('x', { timestamp: '2024-01-01T00:00:00.000Z', customTitle: 'first' }),
      E('x', { timestamp: '2024-01-01T00:00:01.000Z' }),
    ]
    const second = [
      E('x', { timestamp: '2024-01-01T00:00:02.000Z', customTitle: 'second' }),
    ]
    await store.append(key, first)
    // Let the clock move, so a summary mtime frozen at the first append shows.
    await new Promise(resolve => setTimeout(resolve, 5))
    await store.append(key, second)
    await store.append({ projectKey: 'Q', sessionId: 's2' }, [
      E('x', { timestamp: '2024-01-01T00:00:00.000Z' }),
    ])

    const summaries = await store.listSessionSummaries('P')
    expectSame(
      summaries.map(s => s.sessionId),
      ['s1'],
    )
    const { mtime, data } = summaries[0]!
    assert.ok(
      Number.isInteger(mtime) && mtime > 1e12,
      `summary mtime must be integer epoch milliseconds, got ${mtime}`,
    )
    if (store.listSessions) {
      const [session] = await store.listSessions('P')
      assert.ok(
        mtime >= session!.mtime,
        `summary mtime ${mtime} is older than listSessions mtime ` +
          `${session!.mtime}, so the SDK would treat the summary as stale. ` +
          'Stamp both from the same clock on every append.',
      )
    }
    // `data` is opaque, so compare it with the SDK's own fold.
    const prev = foldSessionSummary(undefined, key, first)
    const expected = foldSessionSummary(prev, key, second)
    expectSame(data, expected.data)

    // Subagent appends must not touch the main session's summary.
    await store.append({ ...key, subpath: 'subagents/a' }, [
      E('x', { timestamp: '2024-01-01T00:00:09.000Z', customTitle: 'sub' }),
    ])
    const afterSub = await store.listSessionSummaries('P')
    expectSame(
      afterSub.map(s => ({ sessionId: s.sessionId, data: s.data })),
      [{ sessionId: 's1', data: expected.data }],
    )

    expectSame(await store.listSessionSummaries('never-seen'), [])
    if (store.delete) {
      await store.delete(key)
      expectSame(await store.listSessionSummaries('P'), [])
    }
  })

  test('delete main then load returns null', async () => {
    const store = await makeStore()
    if (!store.delete) return
    await store.append(KEY, [E('a')])
    await store.delete(KEY)
    assert.equal(await store.load(KEY), null)
    await store.delete({ projectKey: 'x', sessionId: 'never' })
  })

  test('delete main cascades to subkeys', async () => {
    const store = await makeStore()
    if (!store.delete) return
    await store.append(KEY, [E('main')])
    await store.append({ ...KEY, subpath: 'subagents/a' }, [E('sa')])
    await store.append({ ...KEY, subpath: 'subagents/b' }, [E('sb')])
    await store.append({ projectKey: 'proj', sessionId: 'other' }, [E('o')])
    await store.append({ projectKey: 'proj2', sessionId: 'sess' }, [E('p2')])
    await store.delete(KEY)
    assert.equal(await store.load(KEY), null)
    assert.equal(await store.load({ ...KEY, subpath: 'subagents/a' }), null)
    assert.equal(await store.load({ ...KEY, subpath: 'subagents/b' }), null)
    expectSame(await store.load({ projectKey: 'proj', sessionId: 'other' }), [
      E('o'),
    ])
    expectSame(await store.load({ projectKey: 'proj2', sessionId: 'sess' }), [
      E('p2'),
    ])
    if (store.listSubkeys) {
      expectSame(await store.listSubkeys(KEY), [])
    }
  })

  test('delete with subpath removes only that subkey', async () => {
    const store = await makeStore()
    if (!store.delete) return
    await store.append(KEY, [E('main')])
    await store.append({ ...KEY, subpath: 'subagents/a' }, [E('sa')])
    await store.append({ ...KEY, subpath: 'subagents/b' }, [E('sb')])
    await store.delete({ ...KEY, subpath: 'subagents/a' })
    expectSame(await store.load(KEY), [E('main')])
    assert.equal(await store.load({ ...KEY, subpath: 'subagents/a' }), null)
    expectSame(await store.load({ ...KEY, subpath: 'subagents/b' }), [E('sb')])
  })

  test('listSubkeys returns subpaths for the session', async () => {
    const store = await makeStore()
    if (!store.listSubkeys) return
    await store.append({ ...KEY, subpath: 'subagents/a' }, [E('sa')])
    await store.append({ ...KEY, subpath: 'subagents/b' }, [E('sb')])
    await store.append(
      { projectKey: 'proj', sessionId: 'other', subpath: 'subagents/c' },
      [E('sc')],
    )
    const subs = (await store.listSubkeys(KEY)).sort()
    expectSame(subs, ['subagents/a', 'subagents/b'])
  })

  test('listSubkeys excludes main transcript', async () => {
    const store = await makeStore()
    if (!store.listSubkeys) return
    await store.append(KEY, [E('main')])
    expectSame(await store.listSubkeys(KEY), [])
    expectSame(
      await store.listSubkeys({ projectKey: 'x', sessionId: 'never' }),
      [],
    )
  })
}
