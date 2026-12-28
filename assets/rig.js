// Kanto Ilaw • poseable cutout ensemble. Axes in camera space, +y down.
const cv = document.querySelector("canvas"),
  c = cv.getContext('2d', {
    alpha: false
  }),
  {
    sin,
    cos,
    PI,
    abs,
    pow,
    sqrt,
    min,
    max
  } = Math
const ink = '#281724',
  dark = '#180f1b',
  cream = '#fff0d3',
  gold = '#ffbc32'
let t = 0
const clamp = x => min(1, max(0, x)),
  mix = (a, b, f) => a + (b - a) * f,
  S = x => x * x * (3 - 2 * x),
  e = (a, b, x = t) => S(clamp((x - a) / (b - a))),
  bell = (a, w) => Math.exp(-(((t - a) / w) ** 2))

function group(x = 0, y = 0, r = 0, w = 1, h = w) {
  c.save();
  c.translate(x, y);
  c.rotate(r);
  c.scale(w, h)
}

function end() {
  c.restore()
}

function fill(p, f, l = 0, b = ink) {
  if (f) {
    c.fillStyle = f;
    c.fill(p)
  }
  if (l) {
    c.strokeStyle = b;
    c.lineWidth = l;
    c.stroke(p)
  }
}

function P(d, f, l = 0, b) {
  fill(new Path2D(d), f, l, b)
}

function O(x, y, w, h, f, l = 0, b, r = 0) {
  let p = new Path2D;
  p.ellipse(x, y, w, h, r, 0, PI * 2);
  fill(p, f, l, b)
}

function L(x, y, X, Y, col, w) {
  c.strokeStyle = col;
  c.lineWidth = w;
  c.beginPath();
  c.moveTo(x, y);
  c.lineTo(X, Y);
  c.stroke()
}

function grad(g, a) {
  a.forEach((col, i) => g.addColorStop(i / (a.length - 1), col));
  return g
}

function H(x, X, ...a) {
  return grad(c.createLinearGradient(x, 0, X, 0), a)
}

function V(y, Y, ...a) {
  return grad(c.createLinearGradient(0, y, 0, Y), a)
}

function R(x, y, r, ...a) {
  return grad(c.createRadialGradient(x, y, 0, x, y, r), a)
}

function glow(x, y, w, h, col) {
  group(x, y, 0, w, h);
  c.globalCompositeOperation = 'screen';
  O(0, 0, 1, 1, R(0, 0, 1, col, col.slice(0, 7) + '00'));
  end()
}

function hex(n) {
  return '#' + n.toString(16).padStart(6, '0')
}

function dash(d, col, l, pattern) {
  c.setLineDash(pattern);
  P(d, null, l, col);
  c.setLineDash([])
}
const profiles = sourceCast.map(([name, ...colors]) => [name, ...colors.map(hex)])

function limb(x, y, k, j, u, v, w = 18, col = '#5b4040') {
  let d = 'M' + x + ' ' + y + ' L' + k + ' ' + j + ' L' + u + ' ' + v
  P(d, null, w, ink);
  P(d, null, w * .47, col);
  group(-2, -1);
  P(d, null, w * .12, '#ffcf9866');
  end()
}

function ball(x, y, w, h, col, s = 6) {
  O(x, y, w, h, R(x - w * .28, y - h * .42, w * 1.63, col[0], col[1], col[2]), s)
}

function head(i, look, up, mood, blink, open, grin) {
  const mai = i == 2,
    [name, coat, cap, skin] = profiles[i],
    hair = ['#985133', '#582938', '#271222']
  if (mai) {
    for (let q of [-1, 1]) {
      ball(132 * q, -77, 63, 69, hair, 9);
      group(q * 136, -80, q * .4);
      P('M-38 -21 Q-6 -67 33 -30 M-41 -6 Q-14 -42 14 -39', null, 4, '#ffb66290');
      end()
    }
  }
  O(0, 1, 160, 156, R(-28, -52, 219, mai ? '#fff5e5' : '#ffdfbc', mai ? '#ffdeb5' : '#f4b884', skin, mai ? '#98483b' : '#783635'), 11)
  P('M-153 -8 Q-147 -117 -36 -143 M145 -43 Q170 33 121 89', null, 5, '#ffe9a7ca')
  for (let s of [-1, 1]) {
    group(s * 93 + look * 18, 56, 0, 1, .55);
    O(0, 0, 51, 51, R(0, 0, 51, '#f55b509c', '#ee4f4345', '#f1454100'));
    end()
  }
  group(look * 28, up * (mood === 'shock' ? 3 : 14))
  for (let s of [-1, 1]) {
    group(s * 52, 12, look * .05)
    let shocked = mood === 'shock',
      happy = mood === 'laugh',
      asleep = mood === 'sleep'
    if (asleep || blink > .85 || happy) {
      P(happy ? 'M-22 8 Q0 -20 22 8' : 'M-21 3 Q0 20 21 3', null, 9, dark)
      if (mai) {
        L(s * 17, 7, s * 23, 14, ink, 5);
        L(s * 7, 10, s * 10, 17, ink, 4)
      }
    } else {
      group(0, 0, 0, 1, max(.06, 1 - blink))
      if (shocked) {
        O(0, 0, 32, 35, '#fff8dc', 7);
        O(look * 13, up * 12, 9, 11, dark)
      } else {
        O(0, 0, 15, 22, V(-21, 22, dark, '#48211f'), 2)
        O(-4, -10, 4.8, 6, '#fff9df');
        O(4, 11, 3, 2, '#ed985c')
        if (mai) P('M-15 -10 Q0 -30 16 -15 L22 -20', null, 5)
      }
      end()
    }
    group(0, shocked ? -43 : asleep ? -28 : -32, s * (mood === 'worry' ? .31 : .09) + look * .12)
    P('M-22 1 Q-2 -11 19 -2', null, 8, ink);
    end()
    end()
  }
  group(0, 72)
  if (mood === 'laugh') {
    let k = 17 + open * 32
    group(0, 0, 0, 1, k / 42)
    let shape = 'M-43 -8 Q0 -1 43 -8 Q35 43 0 42 Q-36 42 -43 -8Z'
    P(shape, '#4c1c2d', 7);
    c.clip(new Path2D(shape));
    O(3, 41, 34, 18, '#fa8472');
    O(0, -12, 43, 15, cream);
    end()
  } else if (mood === 'shock' || mood === 'sleep' || mood === 'worry') {
    O(0, 5, mood === 'sleep' ? 11 : 17, 9 + open * 25, '#451e28', 5);
    O(1, 9 + open * 16, 8, 4, '#f09281')
  } else P('M-32 0 Q-4 ' + (8 + grin * 29) + ' 34 -2', null, 8)
  end();
  end()
  if (mai) {
    P('M-151 15 C-184 -95 -83 -163 0 -158 C104 -161 176 -80 151 21 Q125 3 103 -66 Q55 -25 8 -79 Q-19 -34 -57 -56 Q-98 -6 -110 -36 Q-130 11 -151 15Z', V(-155, 13, '#8f5032', '#683433', '#391e30'), 9)
    P('M-121 -63 Q-100 -118 -41 -130 M-90 -69 Q-74 -110 -30 -127 M42 -120 Q80 -101 94 -75', null, 6, '#ffce8d66')
    P('M-162 6 C-165 -228 165 -228 162 6', null, 26)
    P('M-162 6 C-165 -228 165 -228 162 6', null, 12, gold)
    for (let q of [-1, 1]) {
      group(155 * q, 12, -q * .16);
      ball(0, 0, 34, 59, ['#fff4ae', cap, '#ae4325'], 9)
      O(q * 8, 0, 19, 39, '#f29929', 3, '#ae4f25');
      O(q * 9, -7, 12, 21, '#ffcb51');
      end()
    }
  } else {
    P('M-155 1 Q-165 -40 -149 -72 L-93 -68 L-122 -16 L-127 -37Z M151 4 L120 -40 L127 -14 L100 -58 L151 -62Z', ink, 5)
    P('M-149 -42 Q16 -13 147 -37 L148 -69 L-143 -72Z', '#792c3045')
    let shape = 'M-161 -62 C-152 -144 -77 -182 0 -182 C79 -182 151 -144 161 -62 Q-2 -37 -161 -62Z'
    P(shape, H(-161, 161, '#568caa', cap, '#3273a4', '#102c56'), 10)
    P('M-149 -84 Q-119 -159 -18 -172 M24 -172 Q93 -166 132 -113', null, 5, '#ffeab68f')
    P('M-11 -178 Q-53 -147 -52 -59 M13 -179 Q64 -139 60 -60', null, 3, '#142336b0')
    P('M-131 -112 Q-74 -166 -12 -159 M42 -153 Q85 -145 103 -124', null, 7, '#9ee1ff49')
    O(0, -182, 12, 8, '#3c759a', 5)
    P('M-159 -75 Q-30 -62 157 -77 L160 -59 Q-1 -42 -160 -60Z', cream, 5)
    group(look * 14, 0)
    P('M-154 -57 Q-1 -78 151 -58 L176 -42 Q30 -19 -151 -41Z', V(-65, -27, '#4e97ba', '#183358'), 8)
    dash('M-130 -49 Q0 -37 143 -47', '#c6e1eb9c', 2, [5, 5]);
    end()
  }
}
