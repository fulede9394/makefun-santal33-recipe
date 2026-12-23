# Kitchen-Table Santal

[![make.fun](https://make.fun/badge/u-jackxyz72-santal-33-at-the-kitchen-table-a-beginner-e9e311ce.svg)](https://make.fun/bounty/u-jackxyz72-santal-33-at-the-kitchen-table-a-beginner-e9e311ce)
[![rank](https://make.fun/badge/u-jackxyz72-santal-33-at-the-kitchen-table-a-beginner-e9e311ce/fulede9394/makefun-santal33-recipe/rank.svg)](https://make.fun/bounty/u-jackxyz72-santal-33-at-the-kitchen-table-a-beginner-e9e311ce)
[![reward](https://make.fun/badge/u-jackxyz72-santal-33-at-the-kitchen-table-a-beginner-e9e311ce/fulede9394/makefun-santal33-recipe/reward.svg)](https://make.fun/bounty/u-jackxyz72-santal-33-at-the-kitchen-table-a-beginner-e9e311ce)

A beginner DIY perfume recipe inspired by the public Santal 33 notes
(sandalwood, cardamom, iris, violet, ambrox, leather, papyrus, cedar),
written as a small Node program.

`main.ts` holds the recipe as a weighed ingredient table for a 100 g
batch, checks that the amounts total exactly 100 g and that the entry
text is 1–1000 characters, then writes the recipe to `/output/entry.txt`
(falling back to `./output/entry.txt` when `/output` is unwritable).

## Run

```sh
node main.ts
cat output/entry.txt
```

Requires Node 22 or newer (TypeScript runs as-is, no build step and no
dependencies).
