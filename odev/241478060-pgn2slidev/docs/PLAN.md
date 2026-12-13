# pgn2slidev Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Compile a chess-trap PGN into a deterministic Slidev `slides.md` with inline SVG boards.
**Architecture:** Three pure modules (parse → render board SVG → emit markdown) plus a thin CLI; Slidev only consumes the output.
**Tech Stack:** Node ≥ 20 (ESM), chess.js, @slidev/cli, node:test.
**Spec:** `../SPEC.md`

## Global Constraints
- No network, no LLM, no `Date`/`Math.random` in output.
- No commits (delivery location undecided); `.env` never created.
- Only `odev/241478060-pgn2slidev/` is touched.

## Review Focus
- PGN with Windows line endings (`\r\n`) → parses identically (test in Task 1).
- Comment containing only `[%cal ...]` → no empty description paragraph (Task 3).
- Move with no comment → slide still has board + title (Task 3).
- Black-to-move-first not supported → standard start only; documented.
- Text with `<`/`&` in comments → HTML-escaped in output (Task 3).

---

### Task 1: PGN parser — `src/parse.js`
**Produces:** `parsePgn(text: string) → { headers: Record<string,string>, moves: Array<{ ply, san, nag, comment, arrows:[{from,to,color}], marks:[{square,color}], fenBefore, fenAfter, from, to, check, mate }> }`, `class PgnError extends Error`.
- [ ] Tests `test/parse.test.js`: Legal trap yields 7 plies… last move `mate === true`; `[%cal Gf3e5]` → `{from:'f3',to:'e5',color:'G'}`; `\r\n` input equals `\n` input; illegal `Nxe9` throws `PgnError` matching `/geçersiz: Nxe9/`.
- [ ] Implement: chess.js `loadPgn` for headers/validation is lossy on comments, so tokenize movetext ourselves (strip variations, extract `{}` comments, NAG `$n` and suffix `!?`), replay each SAN through `chess.move()`.

### Task 2: Board renderer — `src/board.js`
**Produces:** `renderBoard(fen: string, { arrows, marks, lastMove }) → string` (SVG, 360×360, viewBox fixed).
- [ ] Tests `test/board.test.js`: starting FEN contains 32 piece `<text>` nodes; output identical across two calls; arrow produces a `<line>` with marker; lastMove squares tinted.
- [ ] Implement with Unicode glyphs, integer coordinates only.

### Task 3: Markdown emitter — `src/slides.js` + CLI `src/cli.js`
**Produces:** `toSlides(game) → string`; CLI `node src/cli.js <in.pgn> [-o slides.md]`.
- [ ] Tests `test/slides.test.js`: slide count = plies + 2; `<` escaped; snapshot `test/__snapshots__/legal.md` equals output; sha256 equal across two runs.
- [ ] Implement; CLI exits 1 on `PgnError`.

### Task 4: Content + build + README
- [ ] `tuzaklar/legal.pgn`, `cobanmati.pgn`, `fishing-pole.pgn`; `npm run build` = compile all → `dist/<name>/` via `slidev build --base /<name>/`; index page linking decks.
- [ ] README via github-readme skill (EN + Türkçe, AI Ajan Beyanı).
