// Pasahero • deterministic 30 fps
const plates = ['street', 'inside'].map(k => {
  let im = new Image;
  im.src = 'assets/' + k + '.png';
  return im
})
const ready = Promise.all(plates.map(i => i.decode()))

function rnd(n) {
  let z = sin(321.45 * n + 456.3) * 5381;
  return z - Math.floor(z)
}

function camera(cx, cy, width) {
  let scale = cv.width / width
  c.translate(cv.width / 2, cv.height / 2);
  c.scale(scale, scale);
  c.translate(-cx, -cy)
}

function rain(n, front = 0) {
  for (let j = 1; j <= n; j++) {
    let q = rnd(j + 9),
      y = (rnd(j + 1) * 1920 + t * (830 + 700 * q + front * 320)) % 1920 - 120,
      x = rnd(j) * 1200 - y * .105
    L(x, y, x - 1.6 - 3 * q, y + 15 + 29 * q, 'rgba(213,230,255,' + (.09 + q * .24 + front * .05) + ')', .6 + q * .78 + front * .45)
  }
}

function ripple(x, y, k, w) {
  O(x, y, w * k, 3.4 * k, null, 1.2, 'rgba(255,233,187,' + (.64 * (1 - k)) + ')')
}

function sparks(x, y, amount, t0, col = '#cdefff') {
  let p = (t - t0) / .56;
  if (p <= 0 || p >= 1) return
  group(x, y);
  c.globalAlpha = 1 - p * p
  for (let j = 0; j < amount; j++) {
    let dx = (rnd(j + 1) - .5) * 450,
      dy = -100 - 250 * rnd(j)
    let xx = dx * p,
      yy = dy * p + 320 * p * p
    O(xx, yy, 2 + 3 * rnd(j + 3), 4 + 4 * rnd(j), col, 1, '#426194', Math.atan2(-dx, dy + 640 * p))
  }
  end()
}

function street() {
  let s = e(.24, 2.6),
    w = 887 - 241 * s
  let cx = 483 + 17 * s - 26 * bell(.68, .68),
    cy = 802 + 80 * s + 52 * bell(.88, .77)
  camera(cx, cy, w)
  c.drawImage(plates[0], 0, 0, 1000, 1600)
  glow(504, 501, 153, 101, '#ff962539');
  glow(489, 156, 175, 153, '#ffa04628')
  for (let x of [262, 747]) glow(x, 786, 61, 65, '#ff46215a')
  for (let i = 0; i < 78; i++) ripple(rnd(i) * 1000, 1035 + rnd(i + 3) * 565, (rnd(i + 5) + t * 1.68) % 1, 6 + rnd(i) * 22)
  rain(177)
  let run = e(.53, .84) * (1 - e(1.82, 2.18)),
    f = e(.65, 1.86),
    turn = e(.56, .83),
    jump = e(1.86, 2.38)
  let x = 261 + 210 * f + 31 * jump,
    y = 1365 - 280 * f - 136 * jump,
    sc = 1.15 - .36 * f - .14 * jump
  let arch = sin(PI * jump) * 86 + run * abs(sin(t * 10)) * 18
  O(x, y + 3, 92 * sc, 14 * sc, '#140e22a3')
  group(x, y, 0, 1, -.57);
  c.globalAlpha = .21 * (1 - jump);
  kitty(0, -arch, sc, 1, run, turn > .6);
  end()
  kitty(x, y - arch, sc, 1, run, turn > .6, -.05 + .08 * sin(6 * t), 0, .21 * bell(.698, .08) + .16 * bell(1.81, .072) + .19 * bell(2.4, .055))
  for (let [a, b, u] of [
      [265, 1364, .77],
      [352, 1238, 1.22],
      [468, 1086, 1.78]
    ]) {
    sparks(a, b, 11, u);
    if (t > u && t < u + .58) ripple(a, b, (t - u) / .58, 84)
  }
  rain(78, 1)
}

function cabin() {
  let chase = e(2.5, 3.97),
    up = e(5.04, 6.18),
    tight = e(6.12, 6.75),
    wide = e(7.64, 8.69),
    kick = bell(6.12, .062)
  let cx = 502 - 6 * chase - 136 * up - 71 * tight + 211 * wide + kick * 8,
    cy = 834 - 93 * chase - 140 * up - 40 * tight + 148 * wide + 12 * kick
  let w = 642 + 148 * chase - 137 * up - 164 * tight + 304 * wide - 15 * kick + 7 * sin(2.1 * t)
  cy = max(cy, w * 8 / 9 + 1);
  cy = min(cy, 1420 - w * 8 / 9 - 1)
  camera(cx, cy, w)
  c.drawImage(plates[1], 0, 0, 1000, 1421)
  group();
  c.clip(new Path2D('M382 571 Q394 529 443 541 H571 Q593 538 593 569 V908 H382Z'))
  group(486 + (cx - 500) * .079, 735 + (cy - 740) * .032, 0, 1.18);
  c.drawImage(plates[1], -486, -735, 1000, 1421);
  end();
  end()
  group();
  c.clip(new Path2D('M386 551 H596 V915 H386Z M0 535 L314 612 V766 L0 707Z M706 603 L1000 493 V704 L706 780Z'))
  rain(340);
  end()
  for (let [x, y, r] of [
      [490, 124, 181],
      [486, 270, 106],
      [478, 368, 82],
      [481, 424, 61]
    ]) glow(x, y, r, r, '#ffad2c45')
  kid(2, 712, 1055, .81);
  kid(1, 288, 1061, .84)
  for (let i = 0; i < 24; i++) {
    let x = 370 + rnd(i) * 221 + 14 * sin(t * 1.6 + i),
      y = 138 + ((rnd(i + 1) * 418 + t * 35) % 418)
    O(x, y, 1.6, 1.6, 'rgba(255,236,160,' + (.19 + .15 * sin(t * 2 + i)) + ')')
  }
  if (t < 6.0333) {
    let f = e(2.63, 4.79),
      run = e(2.54, 2.85) * (1 - e(4.51, 4.96))
    let j = clamp((t - 5.16) / (.8733)),
      hop = sin(PI * j)
    let x = 489 + 18 * f - 231 * S(j) + 18 * hop,
      y = 909 + 350 * f
    let sc = .48 + .38 * f
    let a = sin(t * 14.8)
    O(x, y, sc * (94 - 60 * j), sc * 16, 'rgba(35,11,16,' + (.58 * (1 - j)) + ')')
    let lift = abs(a) * 24 * run
    let yy = mix(y, 561, j) - 302 * 4 * j * (1 - j) - lift
    kitty(x, yy, sc, -1, run, false, .07 * sin(t * 7) - hop * .22, 0, .3 * bell(5.1, .112) - .14 * bell(5.32, .12))
  }
  sparks(274, 483, 14, 6.04);
  sparks(287, 478, 23, 7.05);
  sparks(285, 473, 17, 7.32)
  if (t > 6.03 && t < 6.55) {
    group(266, 529);
    c.globalAlpha = 1 - e(6.29, 6.55)
    for (let q of [-1, 1])
      for (let j = 0; j < 3; j++) {
        group(0, 0, q * (.76 + j * .27));
        L(0, -169, 0, -193 - 29 * bell(6.22, .095), ink, 14);
        L(0, -169, 0, -193 - 29 * bell(6.22, .095), gold, 8);
        end()
      }
    end()
  }
  if (t > 8.26)
    for (let q of [-1, 1]) {
      group(290 + q * 109, 432 + q * 39 - 21 * e(8.26, 9.56), .1 * q, (.8 + .24 * sin(8 * t + q)) * e(8.26, 8.64))
      P('M0 -26 Q3 -2 18 0 Q2 2 0 27 Q-2 3 -18 0 Q-2 -2 0 -26', cream, 3, '#dc8031');
      end()
    }
}

function draw(time) {
  t = time;
  c.setTransform(1, 0, 0, 1, 0, 0);
  c.lineJoin = c.lineCap = 'round';
  c.imageSmoothingQuality = 'high'
  c.fillStyle = '#18151b';
  c.fillRect(0, 0, cv.width, cv.height)
  group();
  if (t < 2.5) street();
  else cabin();
  end()
  group();
  c.scale(cv.width / 1080, cv.height / 1920)
  c.fillStyle = R(540, 890, 1280, '#1c132000', '#1c102000', '#15091e74');
  c.fillRect(0, 0, 1080, 1920)
  c.textAlign = 'right';
  c.font = 'bold 23px Arial';
  c.letterSpacing = '3px';
  c.shadowBlur = 5;
  c.shadowColor = '#160c08';
  c.fillStyle = '#fff7e6';
  c.fillText('ERINX STUDIO', 1021, 86);
  end()
}
if (!new URLSearchParams(location.search).has('render')) ready.then(() => {
  let start = performance.now();

  function loop(n) {
    draw(((n - start) * .001) % 10);
    requestAnimationFrame(loop)
  }
  requestAnimationFrame(loop)
})
