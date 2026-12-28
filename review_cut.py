"""Run from episode root: python review_cut.py Pasahero.mp4. Needs opencv-python and ffprobe."""

import argparse, json, math, subprocess
from pathlib import Path
import cv2 as cv
import numpy as np


def main():
    ap = argparse.ArgumentParser(description=__doc__)
    ap.add_argument("video", type=Path)
    ap.add_argument("--project", type=Path, default=Path.cwd())
    ap.add_argument("--out", type=Path)
    a = ap.parse_args()
    root = a.project
    cfg = json.loads((root / "project.json").read_bytes())
    timeline = root / "timeline.json"
    shots = (
        json.loads(timeline.read_bytes()).get("shots") if timeline.exists() else None
    )
    report = a.out or root / "work" / "director-review" / a.video.stem
    report.mkdir(exist_ok=True, parents=True)
    streams = json.loads(
        subprocess.check_output(
            ["ffprobe", "-v", "error", "-show_streams", "-of", "json", str(a.video)]
        )
    )["streams"]
    video = next(
        (
            x
            for x in streams
            if x["codec_type"] == "video"
            and not x.get("disposition", {}).get("attached_pic")
        ),
        None,
    )
    audio = next((x for x in streams if x["codec_type"] == "audio"), None)
    issues = []
    if not video:
        issues.append("Missing video")
    if not audio:
        issues.append("No audio stream")
    if not shots:
        issues.append("Missing shot plan in timeline.json")
    if video:
        num, den = map(int, video.get("avg_frame_rate", "0/1").split("/"))
        actual = num / den if den else 0
        if abs(actual - cfg["fps"]) > 0.01:
            issues.append(f"Plan {cfg['fps']} fps vs export {actual:.3f} fps")
        duration = float(video.get("duration") or 0)
        if duration and abs(duration - cfg["duration"]) > max(0.08, 2 / max(actual, 1)):
            issues.append(f"Plan {cfg['duration']}s vs export {duration}s")
    if not shots or not video:
        result = dict(
            video=a.video.name,
            warnings=issues,
            creative_review="blocked",
            frames_checked=0,
        )
        (report / "report.json").write_text(json.dumps(result, indent=2), "utf8")
        print(*issues, sep="\n")
        raise SystemExit(1)
    v = cv.VideoCapture(str(a.video))
    if not v.isOpened():
        ap.error("Cannot decode video")
    fps = v.get(cv.CAP_PROP_FPS)
    w, h = [int(v.get(j)) for j in (3, 4)]
    warnings = [i for i in issues if "vs export" in i]
    targets = {}
    rows = []
    last = 0
    if abs(w / h - cfg["width"] / cfg["height"]) > 0.003:
        warnings.append("Aspect ratio differs from plan")
    for i, s in enumerate(shots, 1):
        x, y = float(s["start"]), float(s["end"])
        if not 0 <= x < y or not math.isfinite(y):
            ap.error("Check shot " + str(i))
        if abs(x - last) > 1 / fps:
            warnings.append(f"Gap or overlap before shot {i}")
        last = y
        first = math.ceil(x * fps - 1e-6)
        stop = math.ceil(y * fps - 1e-6)
        if first >= stop:
            warnings.append(f"No frame for shot {i}")
        row = {"shot": i, "scene": s.get("scene", ""), "seconds": [x, y], "frames": []}
        for frame in sorted({first, (first + stop - 1) // 2, stop - 1}):
            targets.setdefault(frame, []).append(row)
        rows.append(row)
    if abs(last - cfg["duration"]) > 1 / fps:
        warnings.append("Timeline end differs from plan")
    width = 180 if w < h else 320
    height = round(width * h / w)
    n = 0
    flat = []
    sheet = None
    page = 0
    while True:
        ok, im = v.read()
        if not ok:
            break
        if im[::32, ::32].std() < 4:
            flat.append(n)
        for row in targets.get(n, []):
            row["frames"].append(n)
            if (row["shot"] - 1) // 6 + 1 != page:
                if page:
                    save(report, page, sheet)
                page = (row["shot"] - 1) // 6 + 1
                sheet = np.zeros(((height + 30) * 6, 3 * width, 3), np.uint8)
            top = ((row["shot"] - 1) % 6) * (height + 30)
            left = (len(row["frames"]) - 1) * width
            sheet[top : top + height, left : left + width] = cv.resize(
                im, (width, height), interpolation=cv.INTER_AREA
            )
            cv.putText(
                sheet,
                f"S{row['shot']}  {n / fps:.2f}s",
                (left + 5, top + height + 20),
                cv.FONT_HERSHEY_SIMPLEX,
                0.46,
                (150, 225, 255),
                1,
                cv.LINE_AA,
            )
        n += 1
    v.release()
    if page:
        save(report, page, sheet)
    if abs(n - cfg["total_frames"]) > 1:
        warnings.append("Unexpected frame count")
    if any(f >= n for f in targets):
        warnings.append("Shot samples missing")
    if flat:
        warnings.append("Review nearly uniform frames, including deliberate fades")
    aud = [s for s in streams if s["codec_type"] == "audio"]
    if not aud:
        warnings.append("No audio stream")
    elif "duration" not in aud[0]:
        warnings.append("Check audio duration manually")
    elif abs(float(aud[0]["duration"]) - n / fps) > max(2 / fps, 0.08):
        warnings.append("Audio length mismatch")
    result = dict(
        video=a.video.name,
        frames=n,
        fps=fps,
        size=[w, h],
        pages=page,
        warnings=warnings,
        low_variation=flat,
        shots=rows,
        creative_review="pending manual review",
    )
    (report / "report.json").write_text(
        json.dumps(result, ensure_ascii=False, indent=2), "utf8"
    )
    print(n, "frames,", len(rows), "shots,", page, "pages", warnings)
    if warnings:
        raise SystemExit(1)


def save(folder, page, im):
    (folder / f"page-{page:03}.jpg").write_bytes(cv.imencode(".jpg", im)[1].tobytes())


if __name__ == "__main__":
    main()
