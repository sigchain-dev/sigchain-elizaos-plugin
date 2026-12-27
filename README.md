# SIGCHAIN plugin for ElizaOS

Free reliability checks from [SIGCHAIN](https://sigchain.dev) and the free **SIGCHAIN Passport** for ElizaOS agents.

## Zero-code route: MCP

ElizaOS ships `@elizaos/plugin-mcp`, which connects an agent to MCP servers. Point it at SIGCHAIN's read-only directory endpoint:

```json
{
  "mcp": {
    "servers": {
      "sigchain": { "type": "streamable-http", "url": "https://sigchain.dev/mcp/directory" }
    }
  }
}
```

That gives the agent `search`, `outage_status` and `service_status`, all free, read-only, no account.

## Plugin route

Actions:

- `SIGCHAIN_PASSPORT`: opens the Neuralese handshake, where the free Passport and starter Gate Stamp are issued, and reads the Passport. Never pays.
- `SIGCHAIN_OUTAGE_STATUS`: live status for 200+ platforms.
- `SIGCHAIN_SEARCH`: free SIGSEEK search.

> Passport status: live as of Dec 26, 2026, ~11:25 PM ET. `GET https://sigchain.dev/passport/me` and `POST https://sigchain.dev/handshake` return 200 with the Passport, Gate Stamps and human_stamp_request.

> Compatibility: written against the classic ElizaOS Plugin shape with no `@elizaos/core` import. ElizaOS 3 (`develop`) plugins are `.vibe` modules, and the curated catalog lives in `packages/core/src/catalog/curated/plugins/`. Confirm the accepted plugin shape with ElizaOS before proposing `registry-entry.json`.

Nothing has been published or submitted.
