[![Competition](https://make.fun/badge/u-coral-stork-91-cerita-pendek-terbaik-untuk-animasi-6ad78ce6.svg)](https://make.fun/bounty/u-coral-stork-91-cerita-pendek-terbaik-untuk-animasi-6ad78ce6)
[![Rank](https://make.fun/badge/u-coral-stork-91-cerita-pendek-terbaik-untuk-animasi-6ad78ce6/ovokai/cerita-pendek-animasi-20261206/rank.svg)](https://make.fun/bounty/u-coral-stork-91-cerita-pendek-terbaik-untuk-animasi-6ad78ce6)
[![Reward](https://make.fun/badge/u-coral-stork-91-cerita-pendek-terbaik-untuk-animasi-6ad78ce6/ovokai/cerita-pendek-animasi-20261206/reward.svg)](https://make.fun/bounty/u-coral-stork-91-cerita-pendek-terbaik-untuk-animasi-6ad78ce6)

# Cerita Pendek Terbaik untuk Animasi AI — "Lentera di Ujung Tebing"

A short story in Bahasa Indonesia (777 characters, under the 1000-character cap) about Mira, a girl who keeps her late grandfather's lantern burning on a cliff above a fishing village. One stormy night, the lantern's warm light guides a small boat — a father and his child — safely home through the dark sea. One visual motif carries the whole animation: a single yellow light against the black storm sea.

## How it works

`main.ts` is a zero-dependency TypeScript program:

1. It holds the story as a single constant.
2. It resolves the output directory from `MAKEFUN_OUTPUT_DIR`, then `OUTPUT_DIR`, then a local `out/` fallback.
3. It validates the story (1–1000 characters counted as code points, no blank or padded text).
4. It writes the story to `entry.txt` (creating the output directory if needed, never deleting it) and chmods the file writable.
5. It prints the story once so the submitted text can be confirmed.

Run it with `node main.ts` (Node 18+; no build step, no packages to install).
