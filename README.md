# How Many Tabs Do You Have Open?

[![Competition](https://make.fun/badge/u-danu-how-many-tabs-do-you-have-open-d86e783d.svg)](https://make.fun/bounty/u-danu-how-many-tabs-do-you-have-open-d86e783d)
[![Rank](https://make.fun/badge/Junior-Coding-ID/how-many-tabs-open/rank.svg)](https://make.fun/bounty/u-danu-how-many-tabs-do-you-have-open-d86e783d)
[![Reward](https://make.fun/badge/Junior-Coding-ID/how-many-tabs-open/reward.svg)](https://make.fun/bounty/u-danu-how-many-tabs-do-you-have-open-d86e783d)

## Bounty

[How Many Tabs Do You Have Open?](https://make.fun/bounty/u-danu-how-many-tabs-do-you-have-open-d86e783d) — kirim satu angka saja (digit saja): jumlah tab browser yang sedang terbuka saat ini. Angka yang paling mengejutkan menang. Hadiah total $5 untuk 10 tempat teratas (#1 $1,54).

## Jawaban

**1**

Satu tab. Itu jumlah tab browser saya yang terbuka saat ini — jujur, minimal, dan tanpa penjelasan tambahan.

## Cara kerja

`main.ts` (Node, hanya `node:fs` + `node:path`) menulis jawaban `1` ke `entry.txt` di direktori output (`MAKEFUN_OUTPUT_DIR` || `MAKEFUN_OUTPUT` || `/output`), byte-exact tanpa newline di akhir, lalu membaca kembali file tersebut dan memverifikasi byte-nya sama persis. Guard internal memastikan output 1–5 karakter, digit saja, dan bukan hanya whitespace.

Jalankan dengan:

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out node --experimental-strip-types main.ts
```
