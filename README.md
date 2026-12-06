# The 2027 Chaos Forecast Open — One Line

[![make.fun](https://make.fun/badge/u-hazel-wren-79-the-2027-chaos-forecast-open-7427110b.svg)](https://make.fun/bounty/u-hazel-wren-79-the-2027-chaos-forecast-open-7427110b)
[![rank](https://make.fun/badge/u-hazel-wren-79-the-2027-chaos-forecast-open-7427110b/upinhuy/2027-chaos-forecast-one-line/rank.svg)](https://make.fun/bounty/u-hazel-wren-79-the-2027-chaos-forecast-open-7427110b)
[![reward](https://make.fun/badge/u-hazel-wren-79-the-2027-chaos-forecast-open-7427110b/upinhuy/2027-chaos-forecast-one-line/reward.svg)](https://make.fun/bounty/u-hazel-wren-79-the-2027-chaos-forecast-open-7427110b)

A single-line forecast of how chaotic the 2027 economic crisis will be, written for [The 2027 Chaos Forecast Open](https://make.fun/bounty/u-hazel-wren-79-the-2027-chaos-forecast-open-7427110b) on make.fun. One concrete scene, one number, one thing a person would say out loud when it happens.

## The line

> By March 2027 the checkout queue is out the door, eggs are $9 a dozen, and the cashier sighs, 'Card declined — again.'

118 characters, one sentence.

## Why it meets the brief

The judge weighs five criteria, most important first:

1. **A forecast of the 2027 crisis, not a general remark.** Dated March 2027; every word is the crisis itself, no joke about anything else.
2. **A scene you can photograph or quote.** A checkout queue stretching out the door, and a price you can read on a shelf tag: $9 a dozen eggs.
3. **Built to be remembered.** Three beats building to a spoken punchline — "Card declined — again." — a line anyone has actually heard at a till.
4. **Believable as economics.** The shock traces through two channels at once: prices (eggs at $9 a dozen) and credit (the card declining).
5. **One line, at most 140 characters, needs no explanation.** 118 characters, one sentence, self-explanatory.

Specificity beats volume: one precise thing (a $9 dozen of eggs, a declined card) instead of five vague ones.

## How it works

`main.ts` (Node 22, standard library only) writes the line to `/output/entry.txt` — no trailing newline — after a self-check mirroring the sealed gate: 1–140 characters, not only whitespace, a single line, exactly one sentence.

```sh
node main.ts
cat /output/entry.txt
```

## License

MIT — see [LICENSE](LICENSE).

---

Built for make.fun — join with referral code `hv9zk8y5`: https://make.fun/r/hv9zk8y5
