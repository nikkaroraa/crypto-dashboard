import { Source } from "./types";

export const defaultSources: Source[] = [
  { id: "coindesk", name: "CoinDesk", url: "https://www.coindesk.com/arc/outboundfeeds/rss/", type: "news", enabled: true },
  { id: "cointelegraph", name: "Cointelegraph", url: "https://cointelegraph.com/rss", type: "news", enabled: true },
  { id: "the-defiant", name: "The Defiant", url: "https://thedefiant.io/feed", type: "news", enabled: true },
  { id: "decrypt", name: "Decrypt", url: "https://decrypt.co/feed", type: "news", enabled: true },
  { id: "blockworks", name: "Blockworks", url: "https://blockworks.co/feed", type: "news", enabled: true },
  { id: "dl-news", name: "DL News", url: "https://www.dlnews.com/feed", type: "news", enabled: true },

  { id: "r-ethereum", name: "r/ethereum", url: "https://www.reddit.com/r/ethereum/.rss", type: "reddit", enabled: true },
  { id: "r-defi", name: "r/defi", url: "https://www.reddit.com/r/defi/.rss", type: "reddit", enabled: true },
  { id: "r-cryptocurrency", name: "r/CryptoCurrency", url: "https://www.reddit.com/r/CryptoCurrency/.rss", type: "reddit", enabled: true },
  { id: "r-ethfinance", name: "r/ethfinance", url: "https://www.reddit.com/r/ethfinance/.rss", type: "reddit", enabled: true },

  { id: "vitalik", name: "Vitalik Buterin", url: "https://vitalik.eth.limo/feed.xml", type: "blog", enabled: true },
  { id: "stacy-muur", name: "Stacy Muur Substack", url: "https://stacymuur.substack.com/feed", type: "blog", enabled: true },
  { id: "benjaminion", name: "Benjaminion ETH2", url: "https://benjaminion.xyz/eth2-annotated-spec/feed.xml", type: "research", enabled: true },
  { id: "paradigm", name: "Paradigm", url: "https://www.paradigm.xyz/feed", type: "research", enabled: true },
  { id: "a16z", name: "a16z crypto", url: "https://a16zcrypto.com/feed/", type: "research", enabled: true },

  { id: "uniswap", name: "Uniswap Blog", url: "https://blog.uniswap.org/rss.xml", type: "defi", enabled: true },
  { id: "aave-gov", name: "Aave Governance", url: "https://governance.aave.com/latest.rss", type: "governance", enabled: true },
  { id: "compound-gov", name: "Compound Governance", url: "https://www.comp.xyz/latest.rss", type: "governance", enabled: true },
  { id: "rekt", name: "Rekt News", url: "https://rekt.news/feed", type: "defi", enabled: true },
  { id: "defillama", name: "DeFi Llama", url: "https://defillama.com/rss.xml", type: "defi", enabled: true },

  { id: "nansen", name: "Nansen Research", url: "https://www.nansen.ai/research/rss.xml", type: "research", enabled: false },

  // People / Blogs
  // { id: "hasu", name: "Hasu (Uncommon Core)", url: "", type: "blog", enabled: false }, // No reliable public RSS found for uncommoncore.co.
  // { id: "polynya", name: "Polynya", url: "", type: "blog", enabled: false }, // No reliable public RSS found (Mirror/Substack endpoints not stable).
  { id: "jon-charbonneau", name: "Jon Charbonneau", url: "https://joncharbonneau.substack.com/feed", type: "blog", enabled: true },
  // { id: "delphi-digital", name: "Delphi Digital", url: "", type: "research", enabled: false }, // Could not find a working public RSS feed.
  { id: "messari-research", name: "Messari Research", url: "https://messari.io/rss", type: "research", enabled: true },
  { id: "the-block-research", name: "The Block", url: "https://www.theblock.co/rss.xml", type: "research", enabled: true },

  // Protocols
  { id: "lido-blog", name: "Lido Blog", url: "https://blog.lido.fi/rss/", type: "defi", enabled: true },
  { id: "lido-governance", name: "Lido Governance", url: "https://research.lido.fi/latest.rss", type: "governance", enabled: true },
  { id: "makerdao-governance", name: "MakerDAO Governance", url: "https://forum.makerdao.com/latest.rss", type: "governance", enabled: true },
  { id: "curve-governance", name: "Curve Governance", url: "https://gov.curve.finance/latest.rss", type: "governance", enabled: true },
  // { id: "pendle-blog", name: "Pendle Blog", url: "", type: "defi", enabled: false }, // Could not find a working public RSS feed.
  { id: "eigenlayer-blog", name: "EigenLayer Blog", url: "https://blog.eigenlayer.xyz/rss/", type: "defi", enabled: true },

  // Data / Analytics
  { id: "dune-blog", name: "Dune Analytics Blog", url: "https://dune.com/blog/feed", type: "research", enabled: true },
  // { id: "token-terminal-blog", name: "Token Terminal Blog", url: "", type: "research", enabled: false }, // Could not find a working public RSS feed.
  // { id: "l2beat-blog", name: "L2Beat", url: "", type: "research", enabled: false }, // Could not find a working public RSS feed.
  // { id: "defi-safety", name: "DeFi Safety", url: "", type: "research", enabled: false }, // Could not find a working public RSS feed.

  // News
  { id: "unchained", name: "Unchained", url: "https://www.unchainedcrypto.com/feed", type: "news", enabled: true },
  { id: "bankless", name: "Bankless", url: "https://www.bankless.com/feed", type: "news", enabled: true },
  { id: "the-daily-gwei", name: "The Daily Gwei", url: "https://thedailygwei.substack.com/feed", type: "news", enabled: true },
];

export const defaultKeywords = [
  "Katana", "Sushi", "Morpho", "Yearn", "Agora", "AUSD", "vKAT", "L2", "rollup", "TVL", "bridge", "vault", "lending", "DEX", "stablecoin", "Ethereum", "Arbitrum", "Optimism", "Base", "hack", "exploit", "rug",
];
