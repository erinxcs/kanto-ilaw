# Kanto Ilaw

**Pasahero** · A wordless Filipino short by Erinx Studio · 10 seconds · 1080 × 1920 · 30 fps

A kitten boards a jeepney on a rainy night. Mai spots the new passenger. Kiro sleeps through the entire boarding process, right up until Muning picks a seat.

[**Watch Pasahero with sound**](https://raw.githubusercontent.com/erinxcs/kanto-ilaw/main/preview/Pasahero.mp4) · [Download the project](https://github.com/erinxcs/kanto-ilaw/archive/refs/heads/main.zip) · [Read the five story beats](timeline.json)

![Four frames of Pasahero. Muning waits on a wet street, boards the jeepney, lands on Kiro’s cap and settles in.](preview/frames.jpg)

## Run the animation

Extract the ZIP and open [index.html](index.html) in a modern browser. The animation loops silently, drawn in real time on an HTML canvas. Open [preview/Pasahero.mp4](preview/Pasahero.mp4) for the edited short with music and sound effects.

## How the jump works

The camera follows Muning from the floor of the jeepney to the top of Kiro’s cap. Around six seconds in, the kitten’s landing and Kiro’s head movement need to agree. Once Muning lands, the cap and kitten move together. Mai sees it coming a moment before Kiro does.

To study the timing, open `index.html?render` in the browser, then try these calls one at a time in the developer console after the page loads.

```js
draw(5.36)  // Crouch
draw(5.73)  // In the air
draw(6.18)  // Kiro reacts
draw(9.4)   // Hold on the two passengers
```

| File | What to explore |
| --- | --- |
| [film.js](film.js) | The cut from the street to the jeepney, camera moves, rain and reflections |
| [assets/rig.js](assets/rig.js) and [cast.js](assets/cast.js) | Facial expressions, drawing helpers and character colors |
| [assets/acting.js](assets/acting.js) | Poses, glances, the jump and the delayed reaction |
| [mix.py](mix.py) | Four audio layers, timed splashes and the two meows |
| [render.py](render.py) | Frame capture and motion blur during the fastest action |
| [review_cut.py](review_cut.py) | Checks for duration, sound, frame count and shot coverage |

## Render your own cut

The optional Windows render uses Python 3.12, Microsoft Edge, FFmpeg and FFprobe. Make sure `ffmpeg` and `ffprobe` are on your PATH. Run these commands in the project folder.

```powershell
python -m venv .venv
.\.venv\Scripts\python.exe -m pip install -r requirements.txt
.\.venv\Scripts\python.exe render.py proof
.\.venv\Scripts\python.exe render.py final
.\.venv\Scripts\python.exe mix.py
.\.venv\Scripts\python.exe review_cut.py Pasahero.mp4 --out qa/delivery
```

Check `qa/proof.jpg` for the poses and `qa/delivery/report.json` for the export checks. The new video lands in the project root as `Pasahero.mp4`. The included preview stays in its own folder.

On Windows, [RENDER.bat](RENDER.bat) runs the final render, mix and checks together once the dependencies are installed.

---

*Pasahero* is the standalone Kanto Ilaw demo. The artwork, characters, sounds and film are included for this example. No external service or API key is required for playback or rendering.
