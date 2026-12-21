# Sarmale pentru Bunica · half-kilo round and fun pass

## What changed

Each round starts with 500 g of meat. The bowl empties and the header tracks grams. Finishing an attempt with less than 10 g left triggers the pot reveal and Bunica’s verdict. The result shows the number made, the approximate yield for 1 kg (twice the integer count), active time through the last release, points, uniformity, Perfect rolls, personal best, challenge outcome and a bilingual tip. Pauses, the final landing animation and the reveal add no time. At 25 rolls the 2½–3 minute target allows 6–7.2 seconds per roll. Players can take as long as they like.

The synthesized carol repeats eight complete eight-bar sections every 160 seconds. The 96 BPM audio clock runs continuously through the loop and drives the star, input windows and animation. The optional local `music.mp3` should loop in whole bars from a downbeat at the configured tempo. It fades at the reveal. The shipped game uses the synth.

Hold to fill, tap or swipe each side inward, hold to roll, tap to trim and hold to tuck. The three gauges have a white pointer, black green-zone boundaries and a gold aim point. On touch, two opposite ends build pressure together. One finger anywhere on the roll takes twice as long. Adding a second thumb keeps existing pressure. Mouse and Space apply full pressure. Arrow keys fold the sides.

Bunica introduces the controls and comments on unusual leaves, mistakes, size, streaks and visitors. The pot shows the first good roll as a reference. The reveal lines up the actual pot contents for 2.15 seconds, with gifts counted separately. Feedback includes an Android vibration where available, a brief burst shake, flying points, a pot bounce and a landing sound. Reduced motion suppresses vibration, shake, flying points, counter scaling, pot bounce and reveal zoom.

The share message gives the half-kilo yield, uniformity, one emoji per attempt wrapped every ten, and a count challenge. It uses native share, then clipboard, then a selectable text area. The challenge uses the total made, including gifts and half-credit rolls. The recipient must beat it, so a tie is one short. Signed decimal integers clamp to 1–99. Malformed values are ignored. A zero-count share has a minimum target of 1. The best raw score is local to the browser under `sarmale.best`. Storage failure is harmless.

## Meat and timing

The yield model follows `sarmalerulez-research/reteta.md` §§2, 3 and 5. Half of the roughly 50 medium rolls per kg gives a target of 25. Portion anchors are game tuning choices. Each bag averages 20 g per centered fill.

| Leaf | Start of green | Center | End of green |
| --- | ---: | ---: | ---: |
| Small | 10 g | 11 g | 15 g |
| Normal | 12 g | 20 g | 28 g |
| Huge | 20 g | 32 g | 40 g |
| Torn | 11 g | 17 g | 23 g |

Interpolate linearly on either side of center, round to whole grams and cap at what remains. Charge once on fill release. Red continues the upper slope and wastes that portion. Yellow uses 1–5 g. Neither counts. Canceled holds cost nothing. If the next leaf needs more than the remaining meat at the lower edge of green, give a small leaf. Finish rolling and scoring the final portion before checking the 10 g cutoff.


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
- After 125, 250 and 375 g have been spent, including waste, the carolers request the next leaf. Good or Perfect sends it to the door and adds 50. Any other outcome consumes the request. When a leaf starts with ≤100 g left, the full award doubles, including the match and gift bonuses.
- Titles use a weighted count. Each good or Perfect roll counts once, including gifts. A half-credit roll counts as 0.5. Multiply the sum by 0.70 + 0.003 × uniformity percentage, without rounding. A run of 24 good rolls at 95% yields 23.64. Challenge counts, raw points and personal bests stay separate.

| Minimum weighted count | Title |
| ---: | --- |
| 0 | Gustătorul oficial |
| Any positive count | Ucenic la sarmale |
| 8 | Ajutorul Bunicii |
| 15 | Nepot de nădejde |
| 20 | Mâini de aur |
| 23 | Nepoțel de aur |

## Half-kilo copy · NEW for Stelian’s review

- **Home** — Câte sarmale faci din ½ kg de carne?
- **Challenge** — Poți face peste 24 de sarmale din ½ kg de carne?
- **Bowl** — Mai ai 340 g de carne
- **Simultaneous visit and last tray** — ♪ Colindători! ×2
- **Help** — Ai ½ kg de carne pentru vreo 25 de sarmale. Fă-le mai mici și-ți ies mai multe!
- **Fill** — Ține apăsat și dă drumul pe verde. Pe galben e numai varză. Pe roșu poc! Pierzi umplutura.
- **Rhythm** — Prinde ritmul când se aprinde steaua! Ultimele 100 g îți aduc puncte duble.
- **Reveal** — S-a terminat carnea!
- **Results** — Din jumătate de kil ai făcut 24 de sarmale! Dintr-un kil ți-ar fi ieșit ~48!
- **Share** — Din ½ kg de carne am făcut 24 de sarmale, toate la fel (95%)! 🟩🟩🟨… Tu câte faci? https://sarmalerulez.ro/?r=24

## Sfatul Bunicii · 12 NEW tips for Stelian’s review

The end card shows one tip per completed round. Romanian has an English subtitle and switching language reverses them. The next index persists in `sarmale.tip` with an in-memory fallback. “Sfaturile Bunicii” in help uses tips 2, 1 and 3 in that order. References below are sections of `reteta.md`.

| # | Romanian | English subtitle | Source |
| ---: | --- | --- | --- |
| 1 | Rulează ferm, maică, dar lasă loc să se umfle orezul. | Roll firmly, dear, but leave room for the rice to swell. | §1.3 |
| 2 | Subțiază nervura groasă cu un cuțit. O să rulezi foaia mai ușor. | Trim the thick rib with a knife so the leaf rolls more easily. | §1.2 |
| 3 | Pune la fel de multă umplutură în fiecare. Dacă-s de-o mărime, fierb deodată. | Use the same spoonful each time. Equal-sized rolls cook evenly. | §4.1 |
| 4 | La un kil de carne pun cam 100 g de orez. Îl cântăresc crud. | I use about 100 g of rice per kilo of meat. Weigh it raw. | §1.1, §5 |
| 5 | Gustă varza murată. Dacă-i prea sărată, ține foile în apă rece și schimbă apa. | Taste the sour cabbage. If it’s too salty, soak the leaves in cold water and change the water. | §1.2 |
| 6 | Nu arunca foile rupte! Toacă-le și așază-le pe fundul oalei. | Save the torn leaves! Chop them up and line the bottom of the pot. | §1.2, §1.4 |
| 7 | Fierbe sarmalele până când tai ușor varza cu furculița. | Simmer the rolls until you can cut the cabbage easily with a fork. | §1.6 |
| 8 | A doua zi sunt și mai bune! Păstrează-le la frigider, maică. | They’re even better the next day! Keep them in the fridge, dear. | §1.7, §4.2 |
| 9 | Îndeasă ambele capete ca să nu se desfacă sarmaua la fiert. | Tuck in both ends to keep the roll from opening as it cooks. | §4.1 |
| 10 | Lasă ceapa și orezul să se răcească după ce le călești. Abia apoi pune carnea. | Let the sautéed onion and rice cool before mixing them with the meat. | §1.1, §4.1 |
| 11 | Pune o farfurie cu fundul în sus peste sarmale, să nu se ridice la fiert. | Put an upside-down plate on the rolls to keep them from floating up. | §1.5 |
| 12 | Lasă oala la foc mic. Dacă scade zeama, mai pune apă fierbinte. | Keep the pot at a gentle simmer. Top up with hot water as the liquid cooks down. | §1.5, §4.1 |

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

## Half-kilo verification

Screenshots, logs and Playwright helpers are in `target/half/`. Playwright Core and Chromium used the existing local request routing in `target/server.cjs` with the real CSP from `public/_headers` and the runner’s Unix-pair helper. Test code stays outside `public/`.

- `node target/fun/recipe.test.mjs` checks meter timing, size compensation, beat calibration, uniformity, title boundaries, portion costs and yield over 1,000 seeds.
- `node target/half/check.cjs` uses a controlled clock without audio. It checks challenge parsing, pause during a hold, elapsed time, waste, half credit, gifts, doubled awards, tip rotation across replay and reload, and selectable share text. Centered Perfect rolls made 25 at 95% for 6,608 points on the test day. Small green fills made 34. A mixed run made 22. A reduced-motion 320×568 run also passed with storage denied, including a zero-count replay.
- `node target/half/round.cjs touch` completed a 390×844 round against `?r=24` with one- and two-finger gestures. It made 23 rolls in 2:28, with 96% uniformity, 4,731 points and 0 g left. The challenge correctly needed two more rolls to win.
- `node target/half/round.cjs desktop` completed a 1280×800 mouse round with 24 rolls in 2:51, including a deliberate 21-second idle check. It finished with 5 g, 95% uniformity, 4,934 points and the top title. Its share URL was `https://sarmalerulez.ro/?r=24`. Both real-time runs served all three visitors, doubled the final tray, displayed a bilingual tip, captured native share data and reset to 500 g. The desktop beat interval stayed at 625 ms through the 160-second loop.
- `node target/half/music.cjs` ran the game against an offline Web Audio clock in Chromium for 330 seconds with no input. The rendered samples showed all 528 beats, including both loop boundaries. The game still had 500 g and no visitors. See `render.log` and `long-idle.png`.

## Known gaps

Physical-device audio latency, vibration and native sharing UI still need device testing. The length target is based on scripted pacing. Family playtesting can validate the title cutoffs and new-player pace.
