# The Line, for collectors with AI agents

[The Line](https://www.theline.wtf) is a gallery of about 800 cryptoartists on numbered Lines, from 0 to 1000. This repo teaches your own AI to read it, so it can find art for you, compare artists and plan a collection.

## Start

1. **Connect it, once.** Add `https://www.theline.wtf/mcp` to your AI as a custom connector. There's no sign-in. [Steps for Claude, ChatGPT and others](https://www.theline.wtf/agent).
2. **Start a new chat and paste this:**

> Use The Line connector. If you don't have it, tell me first, then read github.com/MintFaced/theline-agent and follow its AGENTS.md. I want to collect art from The Line. My budget is 2 ETH and I like quiet landscapes and glitch. Shortlist ten works for sale now. For each, give me the price, the link, and why it fits. Don't buy anything.

Without step 1, your AI can read this repo and suggest art, but it can't see prices.

## What's here

| | |
| --- | --- |
| `AGENTS.md` | How to read The Line, and the rules |
| `SKILL.md` | The same, for AIs that load skills |
| `data/` | Every artist, artwork title and token, badge, tag and story summary. Copied from the site each night |
| `examples/` | Requests worth copying |

There are no prices, pictures or collector lists here. Prices change by the hour, so they only come from the live connection.

## Safety

- Nothing here can buy anything. Your AI finds the work, and you decide and sign.
- Never give an AI, or a website, your private key or seed phrase. The Line will never ask for one.
- This is the only official repo. It is linked from [theline.wtf/agent](https://www.theline.wtf/agent). If you came from somewhere else, check.

## Use

The code and instructions are MIT. Artwork titles and names belong to the artists. Story summaries belong to The Line: quote them with a link.
