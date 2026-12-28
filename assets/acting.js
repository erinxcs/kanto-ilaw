// seated body. World anchor is the seat. Cap seat and head share a transform.
function kid(i, x, y, size) {
  let mai = i === 2,
    dir = mai ? -1 : 1,
    [, coat, cap, skin] = profiles[i]
  let hit = bell(6.13, .115) - .37 * bell(6.36, .112) + .12 * bell(6.55, .1)
  let laugh = mai ? e(6.48, 6.8) : e(8.33, 8.75),
    bob = sin(t * 4 + i) * 3 - laugh * abs(sin(t * 12)) * 14
  let lean = mai ? e(3, 3.7) - e(5.3, 6.25) * 1.45 : e(5.16, 5.86) * -.45 + e(7.95, 9) * .72
  let sleepy = !mai ? 1 - e(5.92, 6.07) : 0
  let look = mai ? -1 : .65 - e(5.97, 6.23) * .94 + e(8.55, 8.95) * 1.05,
    up = mai ? .9 - 1.9 * e(5.23, 5.91) + .65 * laugh : .6 - 1.6 * e(5.85, 6.1) + .85 * laugh
  let shock = mai ? e(5.06, 5.55) - e(6.38, 6.55) : e(5.97, 6.11) - e(7.78, 8.22)
  let tilt = mai ? .17 * lean + .06 * sin(10 * t) * laugh : .14 * sleepy + .055 * sin(t * 3) - .12 * e(6.15, 6.53) + .13 * e(7.52, 8.37)
  let hx = dir * 25 * lean + sleepy * 10,
    hy = -422 + bob + sleepy * (15 + 7 * sin(t * 3)) + (mai ? 0 : hit * 45) - shock * 10
  group(x, y, 0, size)
  group(0, 0, 0, 1, .24);
  O(0, 0, 156, 156, R(0, 0, 156, '#130818f2', '#180819b4', '#15071b00'));
  end()
  for (let q of [-1, 1]) {
    let a = dir * (105 + q * 27),
      b = 167 + q * 15 - sin(t * 5 + q) * 7,
      xx = a + dir * 28 + sin(t * 6 + q) * 12 * (mai ? 1 : .44)
    O(xx + dir * 18, 202, 54, 10, '#1e0a1948');
    limb(q * dir * 38, -21, a, 6 + q * 9, xx, b, 27, '#45415d')
    group(xx, b, 0, dir, 1);
    P('M-18 0 Q-16 -23 15 -14 Q51 -8 47 10 L-21 10Z', V(-17, 11, coat, '#54202b'), 7);
    P('M-20 4 L46 4 L49 15 L-20 15Z', cream, 5);
    L(12, -9, 10, -3, cream, 4);
    end()
  }
  let reach = mai ? e(3.36, 4.03) - e(5.08, 5.39) : shock
  for (let q of [-1, 1]) {
    let near = q === dir,
      raise = near ? reach : shock * .83
    let ax = q * 70 + hx * .6,
      ay = -222 + bob,
      bx = q * (116 + raise * 59) + hx * .5,
      by = -130 - raise * 28 + bob,
      cx = q * (88 + raise * 149) + hx * .5,
      cy = -68 - raise * (mai && near ? 79 : 159) + bob
    if (mai && near) {
      cx = mix(cx, -113, laugh);
      cy = mix(cy, -203 + bob, laugh)
    }
    limb(ax, ay, bx, by, cx, cy, 19)
    group(cx, cy, .32 * q);
    ball(0, 0, 24, 25, ['#fff3bf', cap, mai ? '#ae481c' : '#101e3d'], 7)
    if (mai && near && reach > .3) {
      L(-9, 2, -10 - 32 * reach, 5, ink, 22);
      L(-9, 2, -10 - 32 * reach, 5, gold, 12)
    } else ball(-14 * q, -13, 10, 10, [cream, cap, cap], 4)
    end()
  }
  group(0, 0, hx / 420, 1, 1 - bob / 300)
  let coatPath = 'M-88 -29 Q-97 -126 -79 -239 Q-60 -291 0 -290 Q67 -292 80 -237 Q96 -97 88 -28 Q82 2 0 2 Q-83 2 -88 -29Z'
  group();
  c.clip(new Path2D(coatPath))
  P(coatPath, H(-92, 92, mai ? '#48203c' : '#832434', coat, mai ? '#ac609f' : '#f66242', coat, mai ? '#351735' : '#782034'))
  if (!mai)
    for (let j = 0; j < 3; j++) {
      group(0, -191 + j * 50);
      P('M-104 -12 Q0 8 104 -13 L104 9 Q0 28 -104 10Z', H(-95, 95, '#ad7871', cream, '#ffddb0', '#bf8175'));
      end()
    }
  else {
    L(-6, -215, -6, -20, cream, 6);
    for (let j = 0; j < 3; j++) ball(9, -172 + j * 44, 8, 8, [cream, gold, '#bf5014'], 3)
  }
  for (let j = 0; j < 2; j++) P('M-98 ' + (-39 + 14 * j) + ' q90 24 200 0', null, 6, cream)
  P('M-80 -253 Q-99 -115 -76 -20', null, 5, '#ffdc92a3')
  dash('M70 -190 Q84 -128 76 -34', '#ffecac78', 2, [6, 5]);
  end()
  P(coatPath, null, 10)
  group(dir * 45, -241, -dir * .26);
  P('M-23 0 H19 L23 123 L-19 114Z', V(0, 126, ink, cap, cap), 6);
  L(-16, 99, 17, 105, cream, 5);
  end()
  O(0, -258, 95, 29, V(-281, -230, ink, cap), 8)
  end()
  group(hx, hy, tilt)
  glow(dir * 133, -91, 93, 88, '#ffb13b30')
  let mood = laugh > .55 ? 'laugh' : shock > .3 ? 'shock' : sleepy > .12 ? 'sleep' : mai && t < 4 ? 'worry' : 'smile'
  head(i, look, up, mood, max(bell(3.8, .072), bell(7.92, .06), bell(9.89, .053)), mood === 'laugh' ? .79 + sin(t * 12) * .16 : shock * .45 + .12, 1)
  glow(dir * 101, -128, 108, 63, '#ffbb493a')
  if (!mai && t >= 6.0333) {
    O(0, -176, 55, 9, '#10233c90')
    let shake = sin((t - 7) * 43) * e(6.82, 7.02) * (1 - e(7.42, 7.64))
    let settle = e(8.05, 8.75)
    kitty(0, -179, 1.02, -1, 0, 0, shake * .22, settle, hit * .26)
  }
  end();
  end()
}

function kitty(x, y, sc, face, run, back, rot = 0, rest = 0, squash = 0) {
  group(x, y, rot, sc * face * (1 + squash * .48), sc * (1 - squash))
  let fur = ['#ffdb79', '#f2872b', '#be421d'],
    a = sin(t * (back ? 20 : 14.8)) * run
  let ty = -82 + sin(t * 6) * 17 + rest * 65 + run * 14 * sin(t * 16)
  let tail = 'M-28 -24 Q-99 -10 -96 ' + ty + ' q-1 -34 -25 -24'
  P(tail, null, 30, ink);
  P(tail, null, 18, '#eb7625');
  O(-122, ty - 23, 10, 9, cream)
  for (let q of [-1, 1]) {
    let u = q * (38 + 24 * a);
    limb(0, -32, u * .8, -24, u, -8 - 12 * max(0, q * a), 20, '#df7424');
    O(u, -6 - 12 * max(0, q * a), 15, 8, cream, 5)
  }
  ball(0, -41, 52, 39, fur, 7)
  if (!back) O(12, -36, 27, 30, cream)
  let dx = run * 12 + rest * 15,
    dy = -105 + rest * 50 + abs(a) * 8
  group(dx, dy, .068 * sin(t * 4) + rest * .17 + .18 * bell(.42, .26) - .23 * bell(4.84, .28))
  let catpath = 'M-63 -13 L-66 -65 Q-66 -74 -58 -68 L-29 -47 Q0 -55 30 -46 L59 -69 Q68 -75 66 -63 L63 -11 C99 58 -93 66 -63 -13Z'
  P(catpath, R(-16, -33, 98, ...fur), 7)
  for (let q of [-1, 1]) {
    group(0, 0, 0, q, 1);
    if (!back) P('M41 -41 L60 -58 L57 -28Z', '#ff9c7c');
    P('M65 -4 L43 3 L66 8', '#a83a17')
    end()
  }
  for (let z = -1; z < 2; z++) {
    group(z * 16, -46);
    P('M-6 0 Q0 44 7 0', '#ac411d');
    end()
  }
  if (!back) {
    group(run * 18, 0)
    O(0, 19, 34, 19, cream)
    for (let q of [-1, 1]) {
      if (rest > .43 || bell(6.25, .09) > .4 || abs(rot) > .15) P('M' + (q * 26 - 10) + ' 0 q10 10 20 0', null, 5)
      else {
        O(q * 26, 0, 7, 10, dark);
        O(q * 26 - 2, -4, 2.4, 2.6, 'white')
      }
      L(q * 45, 14, q * 77, 9, ink, 3);
      L(q * 45, 20, q * 76, 25, ink, 3)
    }
    P('M-6 12 L6 12 L0 18Z', '#c84d3e', 3)
    P('M-12 19 Q-6 27 0 18 Q6 27 12 19', null, 3)
    if (bell(7.86, .36) > .5 || bell(.42, .34) > .5) O(0, 26, 7, 6, '#d64a52', 3)
    end()
  }
  end()
  if (!back)
    for (let q of [-1, 1]) O(q * 27 + dx * .38, -7 - 11 * max(0, -q * a), 14, 10, cream, 5)
  else {
    O(-8, -33, 33, 22, '#df6726');
    for (let q of [-1, 1]) O(q * 28, -13 + 13 * q * a, 14, 10, '#ffb146', 4);
    P(tail, null, 14, '#ed832a')
  }
  end()
}
