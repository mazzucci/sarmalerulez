# Sarmale pentru Bunica · fun pass

## What changed

The five steps still fit the original 140-second carol. Hold to fill, tap or swipe each side inward, hold to roll, tap to trim and hold to tuck. The three gauges have a white pointer, black green-zone boundaries and a gold aim point. On touch, two opposite ends build pressure together. One finger anywhere on the roll takes twice as long. Adding a second thumb keeps existing pressure. Mouse and Space apply full pressure. Arrow keys fold the sides.

Bunica introduces the controls and comments on unusual leaves, mistakes, size, streaks and visitors. The pot shows the first good roll as a reference. The reveal lines up the actual pot contents for 2.15 seconds, with gifts counted separately. Feedback includes an Android vibration where available, a brief burst shake, flying points, a pot bounce and a landing sound. Reduced motion suppresses vibration, shake, flying points, counter scaling, pot bounce and reveal zoom.

The share message gives the title, count, points, uniformity and one emoji per attempt, wrapped every ten. It uses native share, then clipboard, then a selectable text area. The challenge uses the total made, including gifts and half-credit rolls. The recipient must beat it, so a tie is one short. Signed decimal integers clamp to 1–99. Malformed values are ignored. A zero-count share has a minimum target of 1. The best raw score is local to the browser under `sarmale.best`. Storage failure is harmless.

## Tuning

Two normal leaves start each round. A UTC-day seed then shuffles groups containing one of each leaf. The green range includes its endpoints. A tap has no minimum award. At 96 BPM the following timings apply.

| Meter | Green range | Time to center |
| --- | --- | --- |
| Small | 21–51% | 0.313 s, half a beat |
| Normal | 38–70% | 0.625 s |
| Huge | 58–86% | 1.250 s |
| Torn | 35.5–56.5% | 0.625 s |
| Roll | 40–72% | 0.625 s |
| Tuck | 44–78% | 0.625 s, or 1.250 s with one finger |

- Each of six actions can earn 6 points. These are the fill release, each fold, roll release, trim press and tuck release. The normal beat window is ±170 ms. Perfect uses ±80 ms around the average signed offset of the previous eight on-beat actions, starting at zero. Four precise actions and three green gauges earn Perfect.
- Good earns 100 plus the beat points. Perfect adds 20. Consecutive good or perfect rolls increase the multiplier by 0.05 per roll from ×1.00 to ×1.25. Round to the nearest point before adding the size and visitor bonuses.
- A yellow or red fill ends the attempt immediately for zero. A loose or flattened roll continues through trim and tuck. Either roll fault or a failed seal earns half of the sum of 100 and the beat points, or 50–68. Multiple faults never halve it twice. Any mistake clears the streak.
- Final size starts at 1. Add 0.25 times the leaf scale difference from 1. Add 0.18 times the fill deviation and subtract 0.14 times the tension deviation. Each deviation is measured in half-widths of its green zone. The gold mark solves for the target, staying inside green. The first good or perfect roll sets the target. Subsequent good rolls within 0.085 earn 25 extra.
- Uniformity includes gifts and half-credit rolls. Each counted roll loses 100% of its individual match value at a size difference of 0.4 or greater, proportionally less for a closer match. Average and round to a percentage. No good roll means 0%.
- Visitors at 18, 64 and 110 seconds request the next completed attempt. Success sends it to the door and adds 50. A miss consumes that request. From 120 seconds onward the entire award doubles, including bonuses.
- The title uses raw points multiplied by 0.70 + 0.003 × uniformity percentage, rounded. The best score and displayed points stay unadjusted.

| Minimum adjusted score | Title |
| ---: | --- |
| 0 | Gustătorul oficial |
| 1 | Ucenic la sarmale |
| 900 | Ajutorul Bunicii |
| 1,900 | Nepot de nădejde |
| 3,000 | Mâini de aur |
| 4,100 | Nepoțel de aur |

## Romanian dialogue for Stelian

New lines are marked in `public/lines.js`. The English subtitles live beside them. On an odd-sized milestone, the first exclamation of the streak line precedes the size joke.

- **fill** — Ține apăsat, maică! Dă drumul pe verde.
- **fold** — Atinge fiecare margine, pe rând.
- **roll** — Ține apăsat să rulezi. Pe verde, gata!
- **tuck** — Ține ambele capete! Merge și cu un deget.
- **rhythm** — Când se aprinde steaua, ai bonus de ritm!
- **mouse** — Ține apăsat până la verde. Eu țin oala!
- **fallback** — Cu ambele degete merge mai repede!
- **small** — Foaie mică, maică! Se umple repede.
- **small** — Foaie mică! Numai un pic de orez.
- **huge** — Ditamai foaia! Ține apăsat mai mult.
- **huge** — E cât fața de masă! Mai pune, mai pune!
- **torn** — Foaia-i ruptă! Ai grijă, verdele-i îngust.
- **torn** — Foaie ruptă! Încet, să nu fugă orezul.
- **first** — Asta-i măsura! Fă-le pe toate la fel.
- **match** — Vezi semnul auriu? Acolo ies la fel!
- **big** — Asta-i dovleac, celelalte-s cât degetul!
- **big** — Pe asta o împărțim la trei!
- **tiny** — În Moldova le fac cât degetul mic, maică!
- **tiny** — Asta-i puiul celorlalte!
- **loose** — Mai strânge-o, că se desface!
- **loose** — Stă cam largă cămașa pe ea!
- **pancake** — Asta-i clătită, nu sarma!
- **pancake** — A trecut făcălețul peste ea?
- **open** — S-a desfăcut! O învelim în smântână.
- **open** — Cine-a lăsat ușa deschisă la orez?
- **squeeze** — Mai ușor, că sare orezul!
- **squeeze** — A fugit orezul! Îl prind eu.
- **serie** — Două la rând! Ține-o tot așa și iei mai multe puncte!
- **streak3** — Trei la rând! Cine te-a învățat?
- **streak5** — Cinci la rând! Mai aduc o oală?
- **streak10** — Zece la rând! Îți dau șorțul meu!
- **carolers** — Colindătorii vor următoarea sarma! Să fie bună!
- **carolers** — Mai cântă o dată pentru o sarma bună!
- **carolers** — Iar colindătorii! Le dăm una bună?
- **thanks** — Îți mulțumesc colindătorii, maică!
- **thanks** — Au zis mulțumesc cu gura plină!
- **rush** — Ultima tavă! Acum iei puncte duble!
- **good** — La fel ca celelalte! Parcă-s surori!
- **end** — Pe prima o gust eu, să fim siguri!
- **end** — Se simte până la poartă ce bine miroase!
- **end** — Bunica-i mândră de tine!

## Verification

- Playwright Core and Chromium, 390×844 touch and 1280×800 desktop. The real-time runs use the audio clock, with sound muted in-game on touch. Two-finger holds use a single Chromium touchStart event containing two distinct points. The phone run alternates these with single-finger holds. The desktop run uses the mouse.
- The touch run made 24 rolls for 4,908 points and 95% uniformity. The mouse run made 25 for 4,978 and 93%. Both served all three visits, reached the top title, shared the result and restarted at zero. Full round results are in `phone.log` and `desktop.log`. The screenshots include each leaf type, tuck, streaks, gifts, final tray, reveal and end card.
- A controlled clock with audio unavailable covered quick taps, bursts, all four half-credit failures, tap and swipe folds, pressure, keyboard tuck, pause during a hold, gifts, size mismatch, challenge validation, English translation and record retention. The mixed round made 11 rolls, scored 1,540 and reached 79% uniformity.
- A 320×568 reduced-motion check with storage denied earned two Perfect rolls. The first paid 156. The second paid 478 with a streak, a match, a gift and double points. Native share payload capture and selectable-text fallback both passed. `node target/fun/recipe.test.mjs` checks the seed, windows, size compensation, timing offsets, uniformity and rank boundaries.
- The local server in `target/server.cjs` supplied the static files and actual CSP through Playwright request routing because the workspace denies HTTP listeners. Chromium used a local Unix-pair compatibility helper in this runner. No helper or test code ships in `public/`. The optional music.mp3 is absent, so the game uses its existing synthesizer.

## Known gaps

- Physical Android vibration, iOS touch behavior, Bluetooth audio latency and the receiving app’s native share UI still need device testing. Chromium emulation verified the controls and payloads.
- The title cutoffs and size tolerance are tuning choices based on automated play. Family playtesting and Stelian’s language review are still worthwhile.
- If several events coincide, the latest speech can replace an earlier line. The instructions, visitor banner, multiplier and award remain visible independently.
- The workspace mounts the original Git metadata read-only. The local changes are in place. The same branch history was continued from `3910c03` in `target/history` and exported as `target/fun/fun-pass.bundle`. Nothing was pushed.
