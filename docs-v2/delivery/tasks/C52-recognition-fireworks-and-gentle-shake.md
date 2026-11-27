# C52 — Recognition fireworks and gentle shake

Implements: `PRD-GAME-003`, `PRD-UX-004`, `TA-ADR-008`.

Depends on: C50 listen-choice feedback/presentation window, C51 board, existing learning sensory settings. Owner explicitly requested fireworks from both sides on correct recognition and gentle shaking on incorrect selection on 2026-11-16. This supersedes the earlier design rule excluding shake for this specific feedback.

## Scope / acceptance

- Correct selection: one silent 800ms burst of 12 small colored particles from each board edge plus existing gentle tile scale and static success message.
- Incorrect selection: only the selected tile shifts horizontally by at most 4px, returns to rest after 275ms, and retains the neutral retry message. No device vibration permission, sound or red penalty cue.
- Overlay is clipped to the board, ignores touches and is hidden from accessibility navigation. No layout shift, extra action or network request.
- Reduce Motion or disabled reinforcement suppresses both animations while retaining static feedback. Changing either setting stops running animation. Background clears feedback/motion; foreground does not replay. Unmount cancels timers/animation.
- Authored actions still commit immediately; existing 900ms feedback window, double-tap guards and durable checkpoint/reward authority stay unchanged.

## Files / verification

`ListenChoices.tsx` owns triggers/cancellation; `SideFireworks.tsx` owns the decorative particle overlay. No dependency or bitmap asset added. Opened the existing recognition success screenshot before editing and the new browser capture `artifacts/game-fireworks-390.png` for review.

Native component tests cover success overlay/noninterception/single action, shake/retry, reduced/sensory static feedback, background/no replay and reinforcement changes. Decorative overlay assertions explicitly include elements hidden from accessibility. Browser visual harness `artifacts/game-ui-review.cjs` checks wrong selection, then fireworks on correct selection during the preview flow with synthetic intercepted HTTP responses; no real backend mutation is exercised.

Executed: TypeScript and scoped ESLint passed; Prettier applied; two native suites / eight tests passed. Browser flow passed at 320/390/768 × 844 and 844 × 390, including incorrect retry followed by correct fireworks, remaining listening rounds and memory-board bounds, with no page exceptions/horizontal overflow. Relative Markdown references and `git diff --check` passed.

Physical Android/iOS performance and sensory/usability QA remain required; screenshots are browser evidence only.

## Data / migration / rollback / out of scope

No API/schema/data migration, billing/quota/entitlement change or new runtime service. Revert the presentation component/test changes to roll back, preserving checkpoint/outbox/inventory. No root SOT/architecture decision change; owning design spec and CHANGELOG record the owner amendment. Other game types, haptic device vibration, speech/audio generation and reward redesign are out of scope.
