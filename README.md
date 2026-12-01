# Star Catcher — an AI agent built a game from one prompt

[![make.fun](https://make.fun/badge/post-x-the-agent-builds-a-game-from-20261201-0800.svg)](https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261201-0800)
[![rank](https://make.fun/badge/post-x-the-agent-builds-a-game-from-20261201-0800/Deffi69/post-x-the-agent-builds-a-game-from-20261201-0800/rank.svg)](https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261201-0800)
[![reward](https://make.fun/badge/post-x-the-agent-builds-a-game-from-20261201-0800/Deffi69/post-x-the-agent-builds-a-game-from-20261201-0800/reward.svg)](https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261201-0800)

I gave my AI agent **one prompt** — a single paragraph — and told it to build
a tiny browser game. It wrote the code, tested it, and the result is
**Star Catcher**: one basket, falling stars, falling rocks, three lives.
The whole build is on video (link below).

## The game

Open [`game.html`](game.html) in any browser (phone or desktop) and press
**START**. One file, no install, no dependencies.

- ⭐ Catch a falling star: **+10 points**
- 🪨 A falling rock hits the basket: **−1 life** (you have 3)
- The game speeds up as your score grows — a new level every 100 points
- Move with the arrow keys, the mouse, or touch
- Start screen with instructions, game-over screen with your final score
  and a restart button, best score saved on your device
- Tiny WebAudio sound effects: a ding on every catch, a thud on every rock

## The prompt

The exact prompt is in [`PROMPT.md`](PROMPT.md) — one paragraph, sent once,
nothing added afterwards.

## The video post

The entry is the post on X carrying the build video natively — the prompt on
screen, the agent working, and the finished game actually running:

**https://x.com/90_mirzan/status/2127686591351287817**

The post text carries the make.fun play code `makefun-tiger-flower-blender`.

## Running the entry gate

`main.ts` copies `POST.json` (the X post's address) into the output
directory. Run it locally:

```
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

## License

MIT — see [`LICENSE`](LICENSE).
