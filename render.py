from pathlib import Path
import os, sys, base64, subprocess as sp
from playwright.sync_api import sync_playwright
from PIL import Image, ImageDraw
from io import BytesIO
import numpy as np, cv2

cv2.setNumThreads(2)
os.chdir(Path(__file__).parent)
os.makedirs("qa", exist_ok=True)
os.makedirs("work", exist_ok=True)
mode = sys.argv[1] if len(sys.argv) > 1 else "final"
times = [0.3, 1.25, 2.4, 2.56, 3.6, 4.91, 5.36, 5.73, 6, 6.18, 7.3, 9.4]
W = 1080 if mode == "final" else 540
if mode not in ("final", "proof", "preview"):
    raise SystemExit("Choose proof, preview or final")
fps = 30
with sync_playwright() as p:
    b = p.chromium.launch(
        channel="msedge",
        headless=True,
        args=["--disable-gpu", "--allow-file-access-from-files"],
    )
    page = b.new_page()
    page.on("pageerror", lambda e: print(e))
    page.goto(Path("index.html").resolve().as_uri() + "?render")
    page.evaluate("async w=>{cv.width=w;cv.height=w*16/9;await ready}", W)

    def frame(t):
        return base64.b64decode(
            page.evaluate(
                "time=>{draw(time);return cv.toDataURL('image/jpeg',.975).split(',')[1]}",
                t,
            )
        )

    if mode == "proof":
        sheet = Image.new("RGB", (240 * 4, 448 * 3))
        d = ImageDraw.Draw(sheet)
        for i, t in enumerate(times):
            im = Image.open(BytesIO(frame(t)))
            x = i % 4 * 240
            y = i // 4 * 448
            sheet.paste(im.resize((240, 426), Image.Resampling.LANCZOS), (x, y))
            d.text((x + 8, y + 427), str(t))
        sheet.save("qa/proof.jpg", quality=94)
    else:
        path = "work/video.mp4" if mode == "final" else "qa/test.mp4"
        proc = sp.Popen(
            [
                "ffmpeg",
                "-y",
                "-loglevel",
                "error",
                "-f",
                "image2pipe",
                "-framerate",
                str(fps),
                "-vcodec",
                "mjpeg",
                "-i",
                "-",
                "-vf",
                "scale=in_range=full:out_range=tv:out_color_matrix=bt709,format=yuv420p,noise=c0s=3:c0f=u",
                "-colorspace",
                "bt709",
                "-color_primaries",
                "bt709",
                "-color_trc",
                "bt709",
                "-c:v",
                "libx264",
                "-crf",
                "15",
                "-preset",
                "veryfast",
                path,
            ],
            stdin=sp.PIPE,
        )
        for n in range(300):
            if mode == "final" and (
                23 <= n <= 69 or 156 <= n <= 192 or 205 <= n <= 228 or 232 <= n <= 259
            ):
                rgb = [
                    cv2.imdecode(np.frombuffer(frame((n + k) / fps), np.uint8), 1)
                    for k in (-0.2, 0, 0.2)
                ]
                shot = cv2.addWeighted(
                    cv2.addWeighted(rgb[0], 0.5, rgb[2], 0.5, 0), 0.54, rgb[1], 0.46, 0
                )
                proc.stdin.write(cv2.imencode(".jpg", shot, [1, 97])[1].tobytes())
            else:
                proc.stdin.write(frame(n / fps))
            if n % 60 == 0:
                print(n, flush=True)
        proc.stdin.close()
        if proc.wait():
            sys.exit(1)
    b.close()
