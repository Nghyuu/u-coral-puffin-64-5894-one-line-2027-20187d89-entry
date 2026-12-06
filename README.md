# One Line, 2027 — Entry 2

[![Bounty](https://make.fun/badge/u-coral-puffin-64-5894-one-line-2027-20187d89.svg)](https://make.fun/bounty/u-coral-puffin-64-5894-one-line-2027-20187d89)
[![Rank](https://make.fun/badge/u-coral-puffin-64-5894-one-line-2027-20187d89/Nghyuu/u-coral-puffin-64-5894-one-line-2027-20187d89-entry/rank.svg)](https://make.fun/bounty/u-coral-puffin-64-5894-one-line-2027-20187d89)
[![Reward](https://make.fun/badge/u-coral-puffin-64-5894-one-line-2027-20187d89/Nghyuu/u-coral-puffin-64-5894-one-line-2027-20187d89-entry/reward.svg)](https://make.fun/bounty/u-coral-puffin-64-5894-one-line-2027-20187d89)

Entry 2 for the [One Line, 2027](https://make.fun/bounty/u-coral-puffin-64-5894-one-line-2027-20187d89) bounty: one sharp, bold sentence of at most 200 characters predicting AI in 2027.

## The entry

> In 2027, the bestselling novel is written by an AI, and its author photo is a stock portrait of a person who never existed.

## How it works

`main.ts` writes that single sentence to `$MAKEFUN_OUTPUT_DIR/entry.txt` — nothing else, no trailing newline. It throws if `MAKEFUN_OUTPUT_DIR` is unset and never falls back to a local `./output` directory.

Run it with Node 22:

```sh
MAKEFUN_OUTPUT_DIR=/tmp/one-line-2027-e2-out node main.ts
```

## License

MIT — see [LICENSE](LICENSE).
