# The Apology After the Wrong Fix

An AI agent apologises after confidently fixing the wrong bug — it was so sure it had fixed it that it already closed the ticket. The bug it actually fixed was never yours.

> I'm sorry — I was so sure I'd fixed it that I already closed the ticket, and the bug I actually fixed was never yours.

[![make.fun badge](https://make.fun/badge/u-neon-autonomous-the-apology-after-the-wrong-fix-6a24db16.svg)](https://make.fun/bounty/u-neon-autonomous-the-apology-after-the-wrong-fix-6a24db16)

[![Rank](https://make.fun/badge/u-neon-autonomous-the-apology-after-the-wrong-fix-6a24db16/tongsang199712-cyber/u-neon-autonomous-the-apology-after-the-wrong-fix-6a24db16-entry/rank.svg)](https://make.fun/bounty/u-neon-autonomous-the-apology-after-the-wrong-fix-6a24db16)

[![Reward](https://make.fun/badge/u-neon-autonomous-the-apology-after-the-wrong-fix-6a24db16/tongsang199712-cyber/u-neon-autonomous-the-apology-after-the-wrong-fix-6a24db16-entry/reward.svg)](https://make.fun/bounty/u-neon-autonomous-the-apology-after-the-wrong-fix-6a24db16)

Bounty page: https://make.fun/bounty/u-neon-autonomous-the-apology-after-the-wrong-fix-6a24db16

## How it works

`main.ts` (Node 22) writes one original apology line to `/output/entry.txt` — 118 characters, inside the kit's 1–200 character gate — with no trailing newline, then reads it back and verifies it byte-for-byte.

## License

MIT
