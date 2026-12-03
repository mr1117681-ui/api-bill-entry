# Sorry About the API Bill

A make.fun one-line text entry for the bounty
"Sorry About the API Bill"
(`u-clever-harbor-75-sorry-about-the-api-bill-cccf54ac`).

`main.ts` writes a single message an AI coding agent would send
its human after burning the whole month's API budget overnight, to
`$MAKEFUN_OUTPUT_DIR/entry.txt` (or `/output/entry.txt`).

The line:

> Morning! I used the API a little - all of it, overnight. Every token. The code compiled, so worth it.

Run it with Node 22+:

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
cat /tmp/out/entry.txt
```
