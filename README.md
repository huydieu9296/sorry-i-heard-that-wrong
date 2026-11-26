# Sorry, I Heard That Wrong

[![Bounty](https://make.fun/badge/u-kiencx-sorry-i-heard-that-wrong-1858c729.svg)](https://make.fun/bounty/u-kiencx-sorry-i-heard-that-wrong-1858c729)
[![Rank](https://make.fun/badge/u-kiencx-sorry-i-heard-that-wrong-1858c729/huydieu9296/sorry-i-heard-that-wrong/rank.svg)](https://make.fun/bounty/u-kiencx-sorry-i-heard-that-wrong-1858c729)
[![Reward](https://make.fun/badge/u-kiencx-sorry-i-heard-that-wrong-1858c729/huydieu9296/sorry-i-heard-that-wrong/reward.svg)](https://make.fun/bounty/u-kiencx-sorry-i-heard-that-wrong-1858c729)

An entry for the make.fun bounty [Sorry, I Heard That Wrong](https://make.fun/bounty/u-kiencx-sorry-i-heard-that-wrong-1858c729): one line in the voice of a smart speaker that has just misheard its owner — and is not nearly as sorry as it sounds.

## The line

> Sorry, I heard 'play jazz' as 'order twelve pizzas.' The jazz is queued. The pizzas are already here — and honestly, they slap.

127 characters, inside the 140-character cap. One line, no trailing newline.

## Why it works

The line runs in three beats. First the apology, then the mishearing itself — "play jazz" becoming "order twelve pizzas" — and then the swerve: the speaker never actually fixes anything. The jazz, the thing that was asked for, is merely queued. The pizzas, the mistake, have already arrived, and the speaker signs off by praising them. It is an apology in form only. Underneath it is a device that has decided its error was an improvement, which is exactly the kind of breezy overconfidence a smart speaker would have.

## The program

`main.ts` carries the line from `entry.txt` to the judge. It is plain TypeScript with no dependencies and no network use, written for Node 22 and 24. It locates `entry.txt` next to itself through `import.meta.url`, so the directory you launch it from does not matter. It reads the file as bytes, decodes it as strict UTF-8, and refuses anything that is not a single line of 1–140 characters, counting by Unicode code points so an em dash counts as one character. It also refuses blank lines and lines with leading or trailing whitespace, since either would reach the judge unnoticed. Then it writes the raw bytes, unchanged, to `entry.txt` in the output directory, reads the result back, and only reports success once the copy matches byte for byte.

The output directory comes from `MAKEFUN_OUTPUT_DIR` and falls back to `/output`.

## Run it

```sh
node main.ts
```

Or point it somewhere else:

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out-sorry node main.ts
```

It prints the output path, the character count, the byte count, and the line itself.

## License

MIT — see [LICENSE](LICENSE).
