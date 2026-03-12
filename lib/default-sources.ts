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
];

export const defaultKeywords = [
  "Katana", "Sushi", "Morpho", "Yearn", "Agora", "AUSD", "vKAT", "L2", "rollup", "TVL", "bridge", "vault", "lending", "DEX", "stablecoin", "Ethereum", "Arbitrum", "Optimism", "Base", "hack", "exploit", "rug",
];
