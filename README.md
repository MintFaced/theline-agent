# The Line, for collectors with AI agents

[The Line](https://www.theline.wtf) is a gallery of about 800 cryptoartists on numbered Lines, from 0 to 1000. This repo teaches your own AI to read it, so it can find art for you, compare artists and plan a collection.

## Start

1. **Connect.** [Add The Line to Claude](https://claude.ai/customize/connectors?modal=add-custom-connector&connectorName=The%20Line&connectorUrl=https%3A%2F%2Fwww.theline.wtf%2Fmcp). Using ChatGPT, Claude Code or something else? [Other ways](https://www.theline.wtf/agent#connect).
2. **Ask.** Paste this into a new chat, with your own budget and taste:

> Use The Line. My budget is 2 ETH and I like photography and glitch. Shortlist ten works for sale now. For each, give me the price, the link, and why it fits. Don't buy anything.

If your AI can't connect but can read GitHub, start the prompt with "Read github.com/MintFaced/theline-agent and follow its AGENTS.md." It can suggest art, but it won't have prices.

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
