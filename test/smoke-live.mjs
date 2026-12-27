import plugin, { sigchainOutageStatus, sigchainSearch, sigchainPassport } from "../dist/index.js";
const out = [];
for (const a of [sigchainOutageStatus, sigchainSearch, sigchainPassport]) {
  const data = await a.handler(null, { content: { text: "solana rpc" } }, {}, {}, (c) => out.push([a.name, c.text]));
  console.log(a.name, JSON.stringify(data).slice(0, 120));
}
console.log("plugin", plugin.name, plugin.actions.length);
console.log(out);
