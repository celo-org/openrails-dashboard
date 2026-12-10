// Hackathons the stats site knows about. Adding one is one entry here: dates,
// tracks and projects come from the Loops House API for `loopsSlug`.
// `dune` (optional) points at the Celo team's Dune queries (see lib/dune.js); when set,
// on-chain numbers come from Dune and match the official board. Without it, the site
// falls back to scanning each project's agent wallet on Blockscout (lib/onchain.js).
// Newest first; the stats home lists them in this order.

export const HACKATHONS = [
  {
    slug: "agents-open-for-business",
    name: "Agents Open for Business",
    loopsSlug: "agents-open-for-business",
    loopsUrl: "https://www.loops.house/agents-open-for-business",
    // Celo's per-code query (Dec 8 run). Its totals are read over submitted projects only,
    // like the numbers DevRel reports; drafts' activity is left out.
    dune: {
      perCode: 9189449,
      submittedOnly: true,
      partners: [
        { id: "textile", label: "Textile FX swaps", tx: "textile_tx", volume: "textile_volume" },
        { id: "x402", label: "x402 settlements", tx: "x402_tx", volume: "x402_volume" },
        { id: "altana", label: "Altana wallet txs", tx: "altana_tx", volume: "altana_volume" },
        { id: "self", label: "Agents with Self Agent ID", tx: "self_id" },
      ],
      tokens: [], // this query has no per-currency split
    },
  },
  {
    slug: "agents-on-open-rails",
    name: "Agents on Open Rails",
    loopsSlug: "agents-on-open-rails",
    loopsUrl: "https://www.loops.house/agents-on-open-rails",
    dune: {
      perCode: 8975671,
      daily: 9006033,
      totals: 8976481,
      board: "https://dune.com/celo/agents-on-open-rails-hackathon",
      partners: [
        { id: "ripio", label: "Ripio wFIAT txs", tx: "ripio_tx", volume: "ripio_volume" },
        { id: "textile", label: "Textile FX txs", tx: "textile_tx", volume: "textile_volume" },
        { id: "buy", label: "buy purchases", tx: "buy_tx", volume: "buy_volume" },
      ],
    },
  },
];

export const getHackathon = (slug) => HACKATHONS.find((h) => h.slug === slug) ?? null;
export const DEFAULT_HACKATHON = getHackathon("agents-on-open-rails");
