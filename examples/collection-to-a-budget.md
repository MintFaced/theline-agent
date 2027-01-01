# A collection to a budget

> I have 5 ETH. Build me a collection of about 25 works from The Line: mostly photography, some glitch, nothing over 0.5 ETH. I want artists other collectors are backing.

1. `search` with "artists gaining collectors photography", then "most widely held photography". Keep the names.
2. `for_sale` with `genre: photography`, `max_eth: 0.5`. Read more than one page. Prefer artists from step 1.
3. `for_sale` with `genre: glitch`, `max_eth: 0.5`.
4. Choose no more than two works an artist. Keep a running total under 5 ETH, leaving some for gas.
5. `get_work` on each choice, last of all, to check its price again.
6. Show a table: work, artist, Line, price, link to buy, link to see it on the wall. Then the total, and what you couldn't find out.
