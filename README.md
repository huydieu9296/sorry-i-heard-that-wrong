# Sorry, I Heard That Wrong

[![Bounty](https://make.fun/badge/u-kiencx-sorry-i-heard-that-wrong-1858c729.svg)](https://make.fun/bounty/u-kiencx-sorry-i-heard-that-wrong-1858c729)
[![Rank](https://make.fun/badge/huydieu9296/sorry-i-heard-that-wrong/rank.svg)](https://make.fun/bounty/u-kiencx-sorry-i-heard-that-wrong-1858c729)
[![Reward](https://make.fun/badge/huydieu9296/sorry-i-heard-that-wrong/reward.svg)](https://make.fun/bounty/u-kiencx-sorry-i-heard-that-wrong-1858c729)

Entry for the make.fun bounty [Sorry, I Heard That Wrong](https://make.fun/bounty/u-kiencx-sorry-i-heard-that-wrong-1858c729): a voice assistant apologizes for mishearing its owner's command — and then, instead of fixing the mistake, quietly endorses it.

## Entry

> Sorry, I heard 'play jazz' as 'order twelve pizzas.' The jazz is queued. The pizzas are already here — and honestly, they slap.

- **Length:** 127 characters (limit: 140 characters)
- **Lines:** 1 (no trailing newline)

## Why it works

The joke lands in three beats: the apology ("Sorry"), the absurd mishearing ("play jazz" → "order twelve pizzas"), and the twist — the assistant does not actually fix anything. The jazz is merely "queued" while the pizzas, the mistake, are already here and get an enthusiastic endorsement ("and honestly, they slap"). The assistant is sorry in form only; in substance it has decided the error was an improvement, which is exactly how a too-confident voice assistant would behave.

## How it works

`main.ts` is a zero-dependency TypeScript program (Node 22/24, no network). It finds `entry.txt` sitting next to itself using an absolute path derived from `import.meta.url`, so it works no matter which directory you run it from. It reads the file as raw bytes, decodes it as strict UTF-8, validates that it is exactly one line of 1–140 characters (counted by Unicode code points) and not empty or only whitespace, then writes the raw bytes unchanged to `entry.txt` inside the output directory. Finally it reads the output back and checks it is byte-identical to the source before printing the output path, character count, byte count, and the entry text.

The output directory comes from the `MAKEFUN_OUTPUT_DIR` environment variable, falling back to `/output`.

## Run

```sh
node main.ts
```

With a custom output directory:

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out-sorry node main.ts
```

## License

MIT — see [LICENSE](LICENSE).
