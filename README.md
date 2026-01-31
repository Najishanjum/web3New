# Web3 Platform

A Web3 platform website demonstrating real blockchain use cases: wallet connectivity, smart contracts, decentralized transactions, DAO governance, and token utilities. Built for Web3 users, developers, startup founders, investors, and students.

## Features

- **Hero** — Decentralization · Trustless · Permissionless · Secure
- **About** — Centralized vs decentralized comparison
- **Core Web3 Features** — Smart contracts, wallet integration, on-chain tx, token transfers, DAO governance, IPFS, analytics
- **How It Works** — Step-by-step blockchain flow
- **Tokenomics** — Token utility and roadmap (no financial promises)
- **Live Web3 Demo** — Connect wallet, balance, network switch, sign message, send test transaction
- **Use Cases** — DeFi, NFT, identity, supply chain, creator economy, education
- **Developer** — API, ABI, SDK, GitHub, network compatibility
- **Roadmap** — Phase 1–4 timeline
- **Trust & Security** — Contract address, audit status, open-source, disclaimer
- **Team** — Founder and contributors
- **Community** — Discord, X, Telegram, GitHub, Medium
- **Footer** — Live network status, block height, wallet connect

## Tech Stack

- **Frontend:** Next.js 14 (App Router), React, Tailwind CSS, Framer Motion
- **Web3:** Wagmi v2, RainbowKit v2, Viem
- **Blockchain:** Ethereum, Polygon (mainnet); testnet supported in demo

## Run on localhost

```bash
cd c:\Users\Lenovo\Downloads\web3New   # or your project path
npm install                             # first time only
npm run dev                             # start dev server
```

Then open **[http://localhost:3000](http://localhost:3000)** in your browser.

## Make it live (deploy)

- **Vercel:** Push the project to GitHub, then import at [vercel.com](https://vercel.com) and deploy. You get a URL like `https://your-project.vercel.app`.
- See **[HOW-TO-RUN.md](./HOW-TO-RUN.md)** for step-by-step localhost and deploy instructions.

## Environment (optional)

Create `.env.local` and add:

```
NEXT_PUBLIC_WALLETCONNECT_PROJECT_ID=your_project_id
```

Get a project ID at [WalletConnect Cloud](https://cloud.walletconnect.com/). The app works without it for local development.

## Live Demo

- **Connect / disconnect** — Use the header or demo section Connect button (MetaMask, WalletConnect, etc.).
- **Address & balance** — Shown after connecting.
- **Network switch** — Switch between Ethereum and Polygon in the demo section.
- **Sign message** — Sign a demo message (no gas).
- **Send test tx** — Sends a small amount to the burn address; use **testnet** only and get testnet ETH from a faucet.

## Disclaimer

This platform is for demonstration and education. Use testnets for experimentation. No financial or legal advice. Always verify contract addresses and do your own research.

## License

MIT
