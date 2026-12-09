# BUKTI SUBMIT — Dog v2 (A Dog's One-Line Yelp Review)

Bounty: https://make.fun/bounty/u-namduong-dev1809-a-dog-s-one-line-yelp-review-3e0cc4d9
Repo: https://github.com/Junior-Coding-ID/dog-review-one-line (repo SUDAH ADA — parent yang update file di GitHub setelah build ini)
Pot: $2 winner-take-all (hanya #1). R2 cutoff 10 Des 00:56 WIB, final 10 Des 08:55 WIB. Entry fee $0.

## Entry (FINAL LOCK, FASE 2 ChatGPT-2)

> ★★★★★ The garden gnome holds an acorn and hasn't blinked since Tuesday; finally, a squirrel who knows "stay."

- 109 karakter (hitung ulang sendiri: node `[...s].length` = 109, python `len()` = 109), 119 byte, 1 baris, tanpa trailing newline, UTF-8.
- Gate RULES.txt kit resmi: /output/entry.txt UTF-8, 1–200 karakter, satu baris, bukan whitespace-only → LOLOS (109 kar).
- Entry R1 Yono yang diganti: Persian rug (125 kar, #140/2.159, skor 635.816).
- Cadangan #1 (121 kar): ★★★★★ The pet camera flagged an intruder at 3 a.m.; it was my reflection in the window, so I barked until it barked back.
- Cadangan #2 (100 kar): ★★☆☆☆ The dog park's return policy is broken: I return the ball, and the humans throw it away again.

## Bukti build (fresh write, direktori BARU)

- Build dir: ~/workspace/bounty-21h30-09des/dog-review-v2-build/
- TIDAK membaca/menyalin file apa pun dari ~/workspace/bounty-09h00-09des/dog-review-build/ (direktori TER-FLAG): YA, tidak disentuh sama sekali.
- entry.txt sha256: 1497734a11c44554fb4f816583df643c2cb0fa820f6720000e89b700b1bea539
- main.ts sha256: 6b313026ad77abc2894506f39ce0e572894790ae1ab8ab52c982af7d97218cf9
- test-gate.ts sha256: 68a62b47a0ee45129c84f4fca152c9ddd3b8e0486b2bb88bb2f1993bcbee8b53
- README.md sha256: dabf4869f3d744bd7ae92bd5c4df43a231d72bb8808ae3499ace0f57003436dc
- LICENSE sha256: 376c0e73a274e9dc3d43dda6ccfe0b21e707cd192150b93f4793509d9d0cf326
- Commit lokal: 8ec7e1a77446704c10f620e7935c867c2589b017 (git init + add + commit di build dir; JANGAN push — parent yang push/update via browser)
- main.ts final content dari ≥2 pesan: YA — 4 pesan asisten berbeda (write v1, edit 1: gate + atomik + baca-balik, edit 2a: import readdirSync, edit 2b: bersih temp basi). entry.txt juga dari 2 pesan (write awal + edit hapus trailing newline).
- Tes 2x: `MAKEFUN_OUTPUT_DIR=/tmp/dog-v2-a node main.ts` dan `/tmp/dog-v2-b` — output byte-identik: YA (cmp lolos); output == entry.txt: YA (cmp lolos). Node v24.22.1.
- test-gate.ts: PASS semua (isi sama persis, 109 kar, satu baris, bukan whitespace-only, UTF-8 valid), exit 0.
- Kit resmi dibaca: RULES.txt + competition.yaml dari ~/workspace/bounty-09h00-09des/kit-dog/u-namduong-dev1809-a-dog-s-one-line-yelp-review-3e0cc4d9-kit/. kit/ dan kit.tar.gz TIDAK di-commit / TIDAK ikut upload.
- README.md: 3 badge make.fun sebagai gambar BER-LINK ke halaman bounty + baris link bounty eksplisit + teks entry.
- LICENSE: MIT lengkap, baris pertama "SPDX-License-Identifier: MIT".

## Kit check resmi (`node <kit>/cli/makefun.mjs check --kit <kit> --repo <build dir> --worktree`)

- 4 passed, 1 failed, 14 skipped, 5 checked at submission. "not ready: fix transcripts_present, then check again".
- PASS: competition_open, snapshot (5 file, 5.865 byte), license_osi (MIT), entrypoint (main.ts root, node22).
- FAIL: transcripts_present — no transcripts were uploaded. INI DIHARAPKAN: bundle transkrip dibuat parent (subagen tidak bisa attach usage row sendiri); parent bundle + check ulang sebelum submit.
- 5 "at submission" (repo_public, repo_owner, repo_created_after_open, commit_in_repo, duplicate_snapshot) — dicek situs saat submit, setelah parent push ke repo GitHub yang sudah ada.
- Catatan kit: kit copy ini level 171, situs level 179 — parent yang putuskan soal kit terbaru saat bundle/submit.

## Sumber AI

- FASE 2 ChatGPT-2 (pengganti Gemini — Neon penuh; 3 prompt, GPT-6.2 High): https://chatgpt.com/share/6b1975ba-e178-83ec-ba35-3af8e3a98dae — vonis REPLACE, Gnome menang duel final 44/50 vs P6 36/50 vs R1 22/50.
- FASE 1 ChatGPT: https://chatgpt.com/share/6b18bbf9-32b4-83ec-9ff6-e0da02730dd3
- FASE 2 Gemini: https://share.gemini.google/RtLjhJBq4rbL
- Loop ChatGPT 18:30: https://chatgpt.com/share/6b194187-e898-83ec-a30f-28b3bc0dfd9c
- Gemini parsial (Hydrogen, bukan vonis sah): https://share.gemini.google/qlbdGdI2KM4W
- Arsip: ~/workspace/bounty-21h30-09des/dog-loop-fase2-chatgpt2.txt
- Cek duplikasi exact-phrase (FASE 2): FINAL LOCK Gnome 0 exact match, Pet Camera 0, Fetch 0.
- Hitungan terverifikasi parent (python): Gnome 109 kar, Pet Camera 121 kar, Dog Park 100 kar — hitung ulang build ini COCOK (109).

## Vonis

SIAP BUNDLE + SUBMIT oleh parent — semua tes lokal lolos, kit check hanya gagal di transcripts_present (bundle parent). Submit SEBELUM R2 cutoff 10 Des 00:56 WIB.
