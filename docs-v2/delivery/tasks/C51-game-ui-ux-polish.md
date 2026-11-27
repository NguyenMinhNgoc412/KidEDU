# C51 — Game hub and session UI/UX

Implements: `PRD-GAME-003/004`, `PRD-UX-004`, `PRD-NAV-001`, `TA-ADR-008`.

Depends on: C50 daily-game runtime/navigation, existing Gentle Growth tokens, design specs 01–04. Owner directly requested game UI/UX improvements on 2026-11-16.

## Scope / behavior

- Hub: a quiet Shapes illustration, one primary play/resume action, a noninteractive three-game overview and a secondary gift explanation. Local preview explicitly says it grants no gifts. Speech navigation becomes a lower-emphasis action.
- Session: a compact three-step journey shows position in the session, with check symbols for previous games and a bordered current step. It is not a skill score or a control to skip games. The grouped accessible label announces current game and position.
- Short landscape screens and font scales above 1.3 omit the supplementary journey to preserve board space; game title and round/pair count stay visible. Portrait sizing reserves journey height before fitting the board.
- Back has a visible 56px surface/pressed state. Memory cards distinguish hidden/open/matched using surface, border and an existing check symbol; artwork stays clear.
- No new animation/audio, dependency or media asset. Existing feedback, reduce-motion, pause, account isolation and reward authority are retained.

## Verification / risks

Reference images opened before editing: `artifacts/c50-tab-games-390.png`, `c50-daily-shadow-390.png`, `c50-daily-memory-390.png`.

Executed: mobile TypeScript and scoped ESLint passed; Prettier applied; three native component/navigation suites (11 tests) and board-layout suite (5 tests) passed. Browser review passed at 320/390/768 × 844 and 844 × 390 with no page exceptions/horizontal overflow and all checked game targets within the viewport. Final hub, memory and landscape-listen captures were opened for visual inspection.

Browser visual review uses `artifacts/game-ui-review.cjs`, with synthetic HTTP responses intercepted only in Playwright. No actual account, backend mutation or production authority is exercised. Captures are `artifacts/game-ui-{hub,shadow,listen,memory}-{width}.png`. The harness plays both preview shadow rounds and all listening rounds, checks all ten memory-card bounds/touch sizes, horizontal overflow and page exceptions. This does not verify the daily API, durable completion or reward claim. Docker was unavailable during this review.

Physical-device, VoiceOver/TalkBack, large-text usability and low-memory QA remain release gates. Decorative hub graphics are hidden from native accessibility; game journey does not add a tappable target.

## Data / migration / rollback

No API/schema/data migration, entitlement/quota change, production unlock or SOT decision change. Revert the C51 presentation files to roll back; retain session/checkpoint/outbox/inventory data. AI, signed production packs, billing and reward redesign are out of scope.

README and design system link this task; CHANGELOG records the presentation update.
