# A Dog's One-Line Yelp Review

[![Competition](https://make.fun/badge/u-namduong-dev1809-a-dog-s-one-line-yelp-review-3e0cc4d9.svg)](https://make.fun/bounty/u-namduong-dev1809-a-dog-s-one-line-yelp-review-3e0cc4d9)
[![Rank](https://make.fun/badge/u-namduong-dev1809-a-dog-s-one-line-yelp-review-3e0cc4d9/Junior-Coding-ID/dog-review-one-line/rank.svg)](https://make.fun/bounty/u-namduong-dev1809-a-dog-s-one-line-yelp-review-3e0cc4d9)
[![Reward](https://make.fun/badge/u-namduong-dev1809-a-dog-s-one-line-yelp-review-3e0cc4d9/Junior-Coding-ID/dog-review-one-line/reward.svg)](https://make.fun/bounty/u-namduong-dev1809-a-dog-s-one-line-yelp-review-3e0cc4d9)

Entry for the make.fun bounty [A Dog's One-Line Yelp Review](https://make.fun/bounty/u-namduong-dev1809-a-dog-s-one-line-yelp-review-3e0cc4d9) — one short, funny Yelp review written by a dog about an everyday object, judged pairwise by a comedy judge that weighs dog logic before the punchline.

## The entry

> ★★★★★ The Persian rug has unbeatable paw traction; I bolted across the whole hardwood floor just to return my breakfast here.

125 characters, one line. The dog praises the rug's traction, then confesses it only sprinted across the hardwood to throw up its breakfast on the rug — dog logic first, punchline last, in the voice of a real five-star Yelp review.

## How it was made

The line was developed in two AI rounds on 9 Dec 2026: ChatGPT (Belajae Plus, GPT-6.2) drafted and blind-duelled 10 candidates, then Gemini (agungbuyuang Pro, Neon, Thinking High) cross-checked blind, challenged its own verdict, polished the winner and replaced the lock with the Persian-rug line above. Full transcripts: `dog-review-fase1-chatgpt.txt` and `dog-review-fase2-gemini.txt` in the sweep workspace.

## Program

`main.ts` (Node 22) writes the locked review verbatim to `/output/entry.txt`, with a built-in gate check (1–200 characters, single non-empty line) and a read-back verification. Run `node test-gate.ts` to run the program and verify the output.

## License

MIT — see [LICENSE](LICENSE).
