"""Mix existing Sound recordings and package the finished edit."""

from pathlib import Path
import os, subprocess as sp

os.chdir(Path(__file__).parent)
Path("work").mkdir(exist_ok=True)
inputs = [
    "assets/bed-one.wav",
    "assets/bed-two.wav",
    "assets/muning.wav",
    "assets/foley.wav",
]
args = ["ffmpeg", "-y", "-loglevel", "error"]
audio = args.copy()
for f in inputs:
    audio += ["-i", f]
stems = []


def cue(src, offset=0, level=0, start=0, length=10, rate=1):
    name = "a" + str(len(stems))
    stems.append(
        f"[{src}:a]atrim=start={start}:duration={length},asetpts=PTS-STARTPTS,asetrate={int(rate * 48000)},aresample=48000,volume={level}dB,adelay={offset}:all=1[{name}]"
    )


cue(0, 0, 9)
cue(1, 600, 1)
cue(2, 147, 9, 0.70, 0.85, 1.10)
cue(2, 7540, 10, 0.66, 0.98, 0.93)
for delay, level, rate in [
    (755, -1, 1.22),
    (1220, -4, 1.38),
    (1770, -3, 1.09),
    (7010, -4, 1.8),
    (7300, -7, 2.1),
]:
    cue(3, delay, level, 0, 0.42, rate)
cue(3, 2325, -8, 1, 0.36, 1.45)
cue(3, 5965, 0, 1, 0.44, 0.94)
mix = (
    "".join("[a%d]" % i for i in range(len(stems)))
    + f"amix=inputs={len(stems)}:normalize=0,atrim=duration=10,afade=t=out:st=9.48:d=0.52,volume=2dB,alimiter=limit=0.80:level=0:latency=1,aresample=48000[out]"
)
sp.run(
    audio
    + ["-filter_complex", ";".join(stems + [mix]), "-map", "[out]", "work/mix.wav"],
    check=True,
)
if Path("work/video.mp4").exists():
    sp.run(
        args
        + [
            "-i",
            "work/video.mp4",
            "-i",
            "work/mix.wav",
            "-map",
            "0:v:0",
            "-map",
            "1:a:0",
            "-c:v",
            "copy",
            "-c:a",
            "aac",
            "-b:a",
            "256k",
            "-movflags",
            "+faststart",
            "-metadata",
            "title=Pasahero | Kanto Ilaw",
            "-metadata",
            "artist=Erinx Studio",
            "Pasahero.mp4",
        ],
        check=True,
    )
