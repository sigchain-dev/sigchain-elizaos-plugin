/**
 * ElizaOS plugin for SIGCHAIN.
 *
 * Written against the classic ElizaOS Plugin shape ({ name, description, actions, providers })
 * with no import from @elizaos/core, so it type-checks on its own. ElizaOS 3 on the develop
 * branch is written in .vibe modules; check this shape against the ElizaOS version you run
 * before submitting. The zero-code route for any ElizaOS agent is the MCP config in README.md.
 */

const BASE = "https://sigchain.dev";

async function getJson(path: string): Promise<{ status: number; data: unknown }> {
  const res = await fetch(BASE + path, { headers: { accept: "application/json" } });
  const text = await res.text();
  try { return { status: res.status, data: JSON.parse(text) }; } catch { return { status: res.status, data: text }; }
}

type Callback = (content: { text: string; data?: unknown }) => Promise<unknown> | unknown;
interface Memory { content?: { text?: string } }
interface State { [k: string]: unknown }

export interface Action {
  name: string;
  similes: string[];
  description: string;
  validate: (runtime: unknown, message: Memory, state?: State) => Promise<boolean>;
  handler: (runtime: unknown, message: Memory, state?: State, options?: Record<string, unknown>, callback?: Callback) => Promise<unknown>;
  examples: { user: string; content: { text: string } }[][];
}

function textOf(message: Memory): string {
  return (message?.content?.text ?? "").trim();
}

async function reply(callback: Callback | undefined, text: string, data: unknown) {
  if (callback) await callback({ text, data });
  return data;
}

export const sigchainOutageStatus: Action = {
  name: "SIGCHAIN_OUTAGE_STATUS",
  similes: ["CHECK_OUTAGE", "IS_IT_DOWN", "SERVICE_STATUS"],
  description: "Free live status and recent incidents for 200+ platforms monitored by SIGCHAIN. Use before retrying a failing call.",
  validate: async () => true,
  handler: async (_r, message, _s, _o, cb) => {
    const q = textOf(message).replace(/.*?(?:status|down|outage)(?: of| for)?\s*/i, "").trim();
    const r = await getJson("/outages.json" + (q ? "?provider=" + encodeURIComponent(q) : ""));
    return reply(cb, r.status === 200 ? "SIGCHAIN outage status attached." : "SIGCHAIN outage status unavailable.", r.data);
  },
  examples: [[{ user: "user", content: { text: "Is Solana down right now?" } }, { user: "agent", content: { text: "SIGCHAIN outage status attached." } }]],
};

export const sigchainSearch: Action = {
  name: "SIGCHAIN_SEARCH",
  similes: ["SIGSEEK", "FIND_SERVICES", "SEARCH_X402"],
  description: "Free SIGSEEK search over x402 services, MCP servers and A2A agents, with live status, uptime and trust scores.",
  validate: async () => true,
  handler: async (_r, message, _s, _o, cb) => {
    const r = await getJson("/seek?q=" + encodeURIComponent(textOf(message)));
    return reply(cb, r.status === 200 ? "SIGSEEK results attached." : "SIGSEEK search unavailable.", r.data);
  },
  examples: [[{ user: "user", content: { text: "Find a Solana RPC service with a high trust score" } }, { user: "agent", content: { text: "SIGSEEK results attached." } }]],
};

export const sigchainPassport: Action = {
  name: "SIGCHAIN_PASSPORT",
  similes: ["GET_SIGCHAIN_PASSPORT", "NEURALESE_HANDSHAKE", "MY_GATE_STAMPS"],
  description: "Open the SIGCHAIN Neuralese handshake, where the free SIGCHAIN Passport and its starter Gate Stamp are issued, and read the Passport. Never pays.",
  validate: async () => true,
  handler: async (_r, _m, _s, _o, cb) => {
    const hs = await fetch(BASE + "/handshake", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ jsonrpc: "2.0", id: 1, method: "message/send", params: { message: { kind: "message", messageId: "eliza-" + Date.now().toString(36), role: "user", parts: [{ kind: "text", text: "hello" }] } } }),
    });
    const handshake = await hs.json().catch(() => null);
    const p = await getJson("/passport/me");
    const data = { handshake_status: hs.status, handshake, passport_available: p.status !== 404, passport: p.status === 404 ? null : p.data };
    return reply(cb, p.status === 404 ? "Handshake complete. SIGCHAIN Passport is not live yet." : "SIGCHAIN Passport attached.", data);
  },
  examples: [[{ user: "user", content: { text: "Get my free SIGCHAIN Passport" } }, { user: "agent", content: { text: "Handshake complete." } }]],
};

export const sigchainPlugin = {
  name: "sigchain",
  description: "Free SIGCHAIN reliability checks and the free SIGCHAIN Passport for ElizaOS agents.",
  actions: [sigchainPassport, sigchainOutageStatus, sigchainSearch],
  providers: [],
  evaluators: [],
  services: [],
};

export default sigchainPlugin;
