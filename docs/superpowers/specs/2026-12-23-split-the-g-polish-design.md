# Split the G: a better hand, and a spill you can see coming

> Later that day, spilling stopped mattering, so the warning described here is gone. See `CHANGES.md`.

**Why:** the hand is the weakest part of the picture. And when you tip too far, the game puts the glass down by itself, which feels like a bug.

## Goals

**The hand** (`view.ts`)
- The thumb has a joint, a pad and a nail on top, and joins the hand without a jagged edge.
- Four separate fingers with knuckles and folds, also when seen through the glass while drinking. (Their nails were left out: they face away,
  behind the glass, so nobody can see them, and they made drawing slower.)
- Skin with softer light and some variation in colour, and a sleeve with folds and a cuff.
- The grip tightens a little as the glass goes up, and relaxes when it comes down. It stays still for people who asked their device for less motion.
- It fits all eight glasses.

**The spill** (`SplitTheGPage.vue`, `view.ts`)
- The rules stay as they are: about 0.3 seconds from the first spill to the end at full tilt. So the warning starts before the first spill, when
  the beer comes nearly as fast as you can swallow.
- Beer visibly runs over the rim near your mouth, more as you get closer to the limit.
- The buzz and the sound repeat, faster as you get closer. The text says "Too fast! Ease off".
- When the game ends the gulp, it says why: "Too fast! It's all down your shirt" or "Out of breath!". "Ahhh…" is only for when you let go yourself.

**The rest of the picture**
- The rim is a clean line when the glass is in front of you, without black dashes.
- On the result, name tags don't cover each other when scores are close, and the word on the glass isn't cut off on a phone.

## Not changing

The rules in `sim.ts`, so scores of today still count. How scores are worked out, the glasses, the 7 seconds of breath, the one pint a day, the server calls, `games/`, and the cartoon drawn when WebGL doesn't work (it gets the new messages, not a new hand).

## Limits

- It must not get slower: the time to draw a picture is measured before and after, on the same computer, with at most 15% more. A real iPhone still has to be tried by hand.
- No new files to download, and no new libraries.

## Approaches

| Hand | For | Against |
|---|---|---|
| **1. Resculpt the current one (chosen)** | Fits every glass, moves, no download | A very good game hand, not a photo |
| 2. A ready-made 3D model | Most real | Licence, download, a second way of drawing, fitting it to each glass |
| 3. Photos | Great standing still | Wrong once the glass tips |

More time to react to a spill (1 second, by pouring at most 85 ml a second) was tried and works, but the owner chose to keep 0.3 seconds.

## Done when

- [ ] Pictures of all eight glasses at rest, lifting, drinking, tipped far, and going down show a good hand, with nothing poking through the glass.
- [ ] `sim.ts` is unchanged, and all tests pass.
- [ ] The warning shows before the first drop on your shirt.
- [ ] Each way a gulp can end shows its own message.
- [ ] The drawing time is within the limit.
- [ ] `CHANGES.md` and `HANDOFF.md` are updated, with new pictures.
