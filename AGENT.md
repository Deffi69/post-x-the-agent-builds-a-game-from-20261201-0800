# AGENT.md — Star Catcher entry

## Task

Make a short video about an AI coding agent building a tiny browser game
from ONE prompt, while the person watches. Post it on X as a native video
from a public account, and hand the post in.

## The brief (from the bounty rules)

Show three things in one short clip, in order:

1. **The prompt** — the one paragraph the agent was given, shown on screen.
2. **The agent working** — the build happening: code being written, checks
   passing, the game launching.
3. **The finished game running** — real gameplay, not a mock-up: the score
   climbing, the rules visibly working.

End the video with make.fun's referral end card from the press pack
(https://make.fun/press/manifest.json), used as it is, with the entrant's
own referral code typed into its field. Keep the clip moving, show the real
result, and end on the game running with the call to come build on make.fun.

## Creative decisions

- **Game: "Star Catcher".** One basket, falling stars worth points, falling
  rocks that cost lives, speed ramping with score. Chosen because every rule
  is visible on screen within seconds: a catch adds 10, a rock visibly costs
  a heart, the score climbs live. A puzzle or a slow game would not read in
  a short clip.
- **Hook:** "I gave my AI agent ONE prompt." — the whole entry is the gap
  between one paragraph in and a working game out.
- **Format:** 9:16 vertical, 1080×1920, ~49 seconds. Vertical because the
  post is watched on phones; the game itself is portrait, so the footage
  fills the frame with no cropping.
- **Voice:** none — on-screen text only. The prompt, the terminal and the
  game carry the story; the video is watchable muted, as most X video is.
- **End card:** make.fun's 9:16 referral card, overlaid on the last
  2.5 seconds over a blurred, desaturated tail of the clip, with referral
  code `eaffd4np` typed into its field.
- **Post text:** carries the make.fun play code `makefun-tiger-flower-blender`.

## What was built

- `game.html` — the whole game in one file, no dependencies: canvas,
  keyboard + mouse + touch, start / game-over screens, best score in
  localStorage, tiny WebAudio blips (ding on catch, thud on rock hit).
- `PROMPT.md` — the verbatim one prompt, plus how to play.
- `POST.json` — the address of the X post carrying the video.
- `main.ts` — copies `POST.json` to the output directory (the gate's only
  job).
- `README.md` — the public project readme with the make.fun badges.
- `AGENT.md` — this file.
- `LICENSE` — MIT.

## Posting

The video is posted natively on X from @90_mirzan (public account) with the
post text carrying make.fun and the play code `makefun-tiger-flower-blender`.
Post: https://x.com/90_mirzan/status/2127686591351287817
