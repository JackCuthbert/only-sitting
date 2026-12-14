# Sounds

## Bells

The bell files are in `public/sounds`, and `BELLS` in `src/model.ts` names them. Each bell has a short file, rung during a session, and a long file for the closing bell; a bell with one file uses it for both. `src/sounds.ts` loads every file when the app starts and plays it through an audio element at the Bell volume. The closing bell is struck three times, `STRIKE_GAP` (4 seconds) apart, each strike ringing over the one before. The code sets no volume for each bell, so a file plays at its own level.

| Bell                 | Files                             | Edits                                                                                                                                                                                                          |
| -------------------- | --------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Temple Bell          | `bell-1.mp3`, `bell-1-long.mp3`   | None.                                                                                                                                                                                                          |
| Singing Bowl         | `bell-2.mp3`, `bell-2-long.mp3`   | Trimmed so the strike starts 5 ms in, with a 3 ms fade-in.                                                                                                                                                     |
| Bright Tibetan Bell  | `bell-3.mp3`                      | A 6 ms fade-in. The recording starts in the middle of a wave, which clicked.                                                                                                                                   |
| Tibetan Singing Bowl | `bell-4.mp3`                      | Cut from the full recording to start 5 ms before the strike and run 17.7 seconds, fading out over the last 6. The strike is softened: a 4 ms fade-in, then held about 5 dB down and eased back to full by 60 ms. |

`public/sounds/CREDITS.md` lists where each file comes from and its licence. The About page shows the same credits and a note on the edits.

### What a bell file needs

- **Format:** MP3, 44.1 kHz stereo. Every browser plays MP3.
- **Starts on time:** the strike starts within about 5 ms of the start of the file. A bell plays when the timer reaches it, so any silence before the strike makes it late.
- **No click at the start:** the file starts in silence, or fades in over its first 3 to 6 ms.
- **No spike at the strike:** the loudest point of the first 30 ms is no more than 1 to 2 dB above the loudest point of the ring after it. A strike far above the ring sounds like a glitch: the Bright Tibetan Bell's was 17 dB above, and the Tibetan Singing Bowl's 5 dB.
- **Ends in silence:** the ring dies away or fades out over several seconds. It never stops suddenly.
- **Length:** 15 to 26 seconds, like the others.
- **Loudness:** close to the other bells at the same Bell volume. Measured over the first 3 seconds as loudness (LUFS, ITU-R BS.1770), the bells run from -33 (Singing Bowl) through -26 (Bright Tibetan Bell) and -19 (Temple Bell) to -15 (Tibetan Singing Bowl). Keep a new bell in that range, and check it by ear beside them.
- **Licence:** one that allows changes and sharing, such as CC0 or CC BY. Note any edits in the credits.

### Editing a bell

These steps use `afconvert`, which comes with macOS, and LAME (`brew install lame`). Any audio editor, such as Audacity, can make the edits in steps 3 to 6.

1. Start from the original download, at the best quality the source offers: the original file, or Freesound's high-quality MP3 preview. Never edit a file that has already been edited and encoded, because each encode loses some quality.
2. Decode it to a 16-bit WAV: `afconvert -f WAVE -d LEI16 original.mp3 bell.wav`.
3. Find the strike, the first sample above a tenth of the file's peak, and cut the file to start 5 ms before it.
4. Fade in over the first 3 ms. If the strike starts in the middle of a wave, fade in over its first 6 ms instead. Use a smooth curve (a raised cosine), not a straight line.
5. If the strike is a spike, soften it: fade in over 4 ms, then lower the level to about 0.55 (-5 dB) and ease it back to full over the first 60 ms. Change the 0.55 until the strike's peak is 1 to 2 dB above the ring's.
6. If the ring runs longer than about 26 seconds, cut it and fade out over the last 6 seconds.
7. Encode once: `lame -V 0 -q 0 --noreplaygain bell.wav bell-N.mp3`. `-V 0` is LAME's highest-quality variable bitrate, about 245 kbps.
8. Decode the MP3 again and check that the strike time, the peak and the loudness match the WAV. Then listen to it beside the other bells at the same Bell volume.
9. Put the file in `public/sounds`. Point `BELLS` in `src/model.ts` and its test in `src/model.test.ts` at it. Add its source, licence and edits to `public/sounds/CREDITS.md`, to `CREDITS` in `src/pages.tsx` and to the `about.bellsNote` text in each language file.

A new bell, not just a new file for one of these, also needs its key in `BellSound` and `BELLS` in `src/model.ts`, a name, short name and tone under `bells` in each language file, an icon in `src/bells.tsx` and a colour in `src/styles/tokens.css`.

## Sound mixer

The Sound mixer files are in `public/nature`, and `src/ambience.ts` names them. They are the OGG files from [Blanket](https://github.com/rafaelmardojai/blanket), shipped unchanged; `public/nature/CREDITS.md` lists each one's source and licence. The mixer decodes each file with Web Audio and loops it with no gap. A gain node sets each sound's volume, and one master gain fades the whole mix in and out.

A new sound needs:

- **A seamless loop:** its end runs into its start with no gap or click.
- **Even volume:** no single sound stands out each time it loops. The loops run from 7 seconds to 2.5 minutes; longer loops hide the repeat better.
- **Loudness close to the others:** measured over 20 seconds, they run from -40 LUFS (Stream) to -23 LUFS (Coffee shop), and most sit between -30 and -25.
- **The same format:** OGG, like the others, encoded once from the edited WAV.
- **Credits:** its source and licence in `public/nature/CREDITS.md` and in `AMBIENCE_CREDITS` in `src/pages.tsx`, and its edits in both.
