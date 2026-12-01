# Funniest One-Line Programmer Horoscope

[![Funniest One-Line Programmer Horoscope](https://make.fun/badge/u-kiencx-funniest-one-line-programmer-horoscope-f27d40e7.svg)](https://make.fun/bounty/u-kiencx-funniest-one-line-programmer-horoscope-f27d40e7)
[![Rank](https://make.fun/badge/u-kiencx-funniest-one-line-programmer-horoscope-f27d40e7/muhamadyusufseptian6-lab/makefun-u-kiencx-funniest-one-line-programmer-horoscope-f27d40e7/rank.svg)](https://make.fun/bounty/u-kiencx-funniest-one-line-programmer-horoscope-f27d40e7)
[![Reward](https://make.fun/badge/u-kiencx-funniest-one-line-programmer-horoscope-f27d40e7/muhamadyusufseptian6-lab/makefun-u-kiencx-funniest-one-line-programmer-horoscope-f27d40e7/reward.svg)](https://make.fun/bounty/u-kiencx-funniest-one-line-programmer-horoscope-f27d40e7)

A make.fun entry for **Funniest One-Line Programmer Horoscope** ($2 top 3: 1st $0.91 / 2nd $0.64 / 3rd $0.45, free entry): one horoscope line for a programmer, under 160 characters, that reads like a real star-sign forecast until the last few words.

## The entry

> The stars say your pull request will be approved this week by a reviewer who only read the title — and the title was a lie.

123 characters. Three beats: a straight horoscope forecast ("The stars say…"), the sting every developer has lived (a reviewer who only read the title), and a second twist in the very last words — the title itself was a lie, so the review approved a fiction.

## How it works

`main.ts` (Node 22, stdlib only, deterministic) writes the entry line to `$MAKEFUN_OUTPUT_DIR/entry.txt`. Nothing else is written; no network, no input files, no dotfiles in the output.

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
cat /tmp/out/entry.txt
```

## License

MIT — see [LICENSE](LICENSE).

---

Built with make.fun — use referral code **515temp1** when you sign up.

Verified deterministic across two runs: entry.txt sha256 `364141233e16714cbf4af39dcb2912a500a3c5b45de75d7909fb1e6bf5783ab6`.
