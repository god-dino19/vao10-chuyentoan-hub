// Preset JSXGraph model builders for the 5 classic KHTN Geometry models
// Uses exact analytic computations for dynamic points so dragging is always smooth & accurate.

function getPalette(isDark) {
  return {
    baseStroke: isDark ? '#F1F5F9' : '#0F172A',
    baseFill: isDark ? '#F1F5F9' : '#0F172A',
    aux: isDark ? '#2DD4BF' : '#0F766E',
    locus: isDark ? '#FBBF24' : '#D97706',
    fixed: isDark ? '#FB7185' : '#BE123C',
    blue: isDark ? '#60A5FA' : '#2563EB',
    purple: isDark ? '#C084FC' : '#7C3AED',
    labelColor: isDark ? '#F8FAFC' : '#0F172A',
    mutedLabel: isDark ? '#94A3B8' : '#475569',
    polygonFill: isDark ? 'rgba(45, 212, 191, 0.06)' : 'rgba(15, 118, 110, 0.05)',
  };
}

function pointLabelAttr(color, offset = [8, 8]) {
  return {
    color,
    offset,
    fontSize: 14,
    cssClass: 'jxg-math-label',
    highlightCssClass: 'jxg-math-label',
    useMathJax: false,
  };
}

function circumcenterCoords(ax, ay, bx, by, cx, cy) {
  const d = 2 * (ax * (by - cy) + bx * (cy - ay) + cx * (ay - by));
  if (Math.abs(d) < 1e-8) return [(ax + cx) / 2, (ay + cy) / 2];
  const a2 = ax * ax + ay * ay;
  const b2 = bx * bx + by * by;
  const c2 = cx * cx + cy * cy;
  return [
    (a2 * (by - cy) + b2 * (cy - ay) + c2 * (ay - by)) / d,
    (a2 * (cx - bx) + b2 * (ax - cx) + c2 * (bx - ax)) / d,
  ];
}

function lineIntersectionCoords(x1, y1, x2, y2, x3, y3, x4, y4) {
  const denom = (x1 - x2) * (y3 - y4) - (y1 - y2) * (x3 - x4);
  if (Math.abs(denom) < 1e-8) return [NaN, NaN];
  const px =
    ((x1 * y2 - y1 * x2) * (x3 - x4) - (x1 - x2) * (x3 * y4 - y3 * x4)) / denom;
  const py =
    ((x1 * y2 - y1 * x2) * (y3 - y4) - (y1 - y2) * (x3 * y4 - y3 * x4)) / denom;
  return [px, py];
}

function footOfPerpCoords(px, py, ax, ay, bx, by) {
  const dx = bx - ax;
  const dy = by - ay;
  const len2 = dx * dx + dy * dy;
  if (len2 < 1e-10) return [ax, ay];
  const t = ((px - ax) * dx + (py - ay) * dy) / len2;
  return [ax + t * dx, ay + t * dy];
}

function createRecord(id, name, type, color, jxgEl, layerKey = null) {
  return {
    id,
    name,
    type,
    color,
    visible: true,
    jxgEl,
    layerKey,
    isPreset: true,
  };
}

export function buildPresetOnBoard(board, presetId, layers, isDark) {
  const pal = getPalette(isDark);
  const records = [];
  const layerMap = {};

  const register = (id, name, type, color, el, layerKey = null) => {
    const rec = createRecord(id, name, type, color, el, layerKey);
    if (layerKey) {
      rec.visible = Boolean(layers[layerKey]);
      el.setAttribute({ visible: rec.visible });
      if (!layerMap[layerKey]) layerMap[layerKey] = [];
      layerMap[layerKey].push(el);
    }
    records.push(rec);
    return el;
  };

  if (presetId === 'hh-1') {
    const A = register(
      'p-A',
      'A',
      'point',
      pal.fixed,
      board.create('point', [1.2, 3.6], {
        name: 'A',
        size: 4,
        fillColor: pal.fixed,
        strokeColor: pal.fixed,
        label: pointLabelAttr(pal.labelColor, [6, 10]),
      })
    );
    const B = register(
      'p-B',
      'B',
      'point',
      pal.fixed,
      board.create('point', [-2.8, -1.6], {
        name: 'B',
        size: 4,
        fillColor: pal.fixed,
        strokeColor: pal.fixed,
        label: pointLabelAttr(pal.labelColor, [-16, -12]),
      })
    );
    const C = register(
      'p-C',
      'C',
      'point',
      pal.fixed,
      board.create('point', [3.6, -1.6], {
        name: 'C',
        size: 4,
        fillColor: pal.fixed,
        strokeColor: pal.fixed,
        label: pointLabelAttr(pal.labelColor, [8, -12]),
      })
    );

    register(
      'poly-ABC',
      'Tam giác ABC',
      'polygon',
      pal.baseStroke,
      board.create('polygon', [A, B, C], {
        borders: { strokeColor: pal.baseStroke, strokeWidth: 2.2 },
        fillColor: pal.polygonFill,
        hasInnerPoints: false,
      })
    );

    // Circumcenter O & circumcircle
    const O = register(
      'p-O',
      'O',
      'point',
      pal.blue,
      board.create(
        'point',
        [
          () => circumcenterCoords(A.X(), A.Y(), B.X(), B.Y(), C.X(), C.Y())[0],
          () => circumcenterCoords(A.X(), A.Y(), B.X(), B.Y(), C.X(), C.Y())[1],
        ],
        {
          name: 'O',
          size: 3.5,
          fillColor: pal.blue,
          strokeColor: pal.blue,
          label: pointLabelAttr(pal.blue, [8, 6]),
        }
      ),
      'circumcircle'
    );

    register(
      'c-O',
      'Đường tròn (O)',
      'circle',
      pal.blue,
      board.create('circle', [O, A], {
        strokeColor: pal.blue,
        strokeWidth: 1.8,
        dash: 0,
      }),
      'circumcircle'
    );

    // Feet of altitudes D, E, F & Orthocenter H
    const D = register(
      'p-D',
      'D',
      'point',
      pal.aux,
      board.create(
        'point',
        [
          () => footOfPerpCoords(A.X(), A.Y(), B.X(), B.Y(), C.X(), C.Y())[0],
          () => footOfPerpCoords(A.X(), A.Y(), B.X(), B.Y(), C.X(), C.Y())[1],
        ],
        {
          name: 'D',
          size: 3,
          fillColor: pal.aux,
          strokeColor: pal.aux,
          label: pointLabelAttr(pal.aux, [6, -14]),
        }
      ),
      'altitudes'
    );
    const E = register(
      'p-E',
      'E',
      'point',
      pal.aux,
      board.create(
        'point',
        [
          () => footOfPerpCoords(B.X(), B.Y(), A.X(), A.Y(), C.X(), C.Y())[0],
          () => footOfPerpCoords(B.X(), B.Y(), A.X(), A.Y(), C.X(), C.Y())[1],
        ],
        {
          name: 'E',
          size: 3,
          fillColor: pal.aux,
          strokeColor: pal.aux,
          label: pointLabelAttr(pal.aux, [8, 6]),
        }
      ),
      'altitudes'
    );
    const F = register(
      'p-F',
      'F',
      'point',
      pal.aux,
      board.create(
        'point',
        [
          () => footOfPerpCoords(C.X(), C.Y(), A.X(), A.Y(), B.X(), B.Y())[0],
          () => footOfPerpCoords(C.X(), C.Y(), A.X(), A.Y(), B.X(), B.Y())[1],
        ],
        {
          name: 'F',
          size: 3,
          fillColor: pal.aux,
          strokeColor: pal.aux,
          label: pointLabelAttr(pal.aux, [-16, 6]),
        }
      ),
      'altitudes'
    );

    const H = register(
      'p-H',
      'H',
      'point',
      pal.fixed,
      board.create(
        'point',
        [
          () => A.X() + B.X() + C.X() - 2 * O.X(),
          () => A.Y() + B.Y() + C.Y() - 2 * O.Y(),
        ],
        {
          name: 'H',
          size: 4,
          fillColor: pal.fixed,
          strokeColor: pal.fixed,
          label: pointLabelAttr(pal.fixed, [8, 8]),
        }
      ),
      'altitudes'
    );

    register(
      'seg-AD',
      'Đường cao AD',
      'segment',
      pal.aux,
      board.create('segment', [A, D], { strokeColor: pal.aux, strokeWidth: 1.6, dash: 2 }),
      'altitudes'
    );
    register(
      'seg-BE',
      'Đường cao BE',
      'segment',
      pal.aux,
      board.create('segment', [B, E], { strokeColor: pal.aux, strokeWidth: 1.6, dash: 2 }),
      'altitudes'
    );
    register(
      'seg-CF',
      'Đường cao CF',
      'segment',
      pal.aux,
      board.create('segment', [C, F], { strokeColor: pal.aux, strokeWidth: 1.6, dash: 2 }),
      'altitudes'
    );

    // Centroid G & Euler center N9
    const G = register(
      'p-G',
      'G',
      'point',
      pal.fixed,
      board.create(
        'point',
        [() => (A.X() + B.X() + C.X()) / 3, () => (A.Y() + B.Y() + C.Y()) / 3],
        {
          name: 'G',
          size: 3.5,
          fillColor: pal.fixed,
          strokeColor: pal.fixed,
          label: pointLabelAttr(pal.fixed, [8, -10]),
        }
      ),
      'eulerLine'
    );

    const N9 = register(
      'p-N9',
      'N₉',
      'point',
      pal.locus,
      board.create(
        'point',
        [() => (O.X() + H.X()) / 2, () => (O.Y() + H.Y()) / 2],
        {
          name: 'N₉',
          size: 3.5,
          fillColor: pal.locus,
          strokeColor: pal.locus,
          label: pointLabelAttr(pal.locus, [8, 8]),
        }
      ),
      'eulerCircle'
    );

    register(
      'c-Euler',
      'Đường tròn 9 điểm (N₉)',
      'circle',
      pal.locus,
      board.create('circle', [N9, D], {
        strokeColor: pal.locus,
        strokeWidth: 2,
      }),
      'eulerCircle'
    );

    // Midpoints Ma, Mb, Mc on Euler circle
    register(
      'p-Ma',
      'Mₐ',
      'point',
      pal.locus,
      board.create('midpoint', [B, C], {
        name: 'Mₐ',
        size: 2.5,
        fillColor: pal.locus,
        strokeColor: pal.locus,
        label: pointLabelAttr(pal.locus, [4, -14]),
      }),
      'eulerCircle'
    );
    register(
      'p-Mb',
      'M_b',
      'point',
      pal.locus,
      board.create('midpoint', [A, C], {
        name: 'M_b',
        size: 2.5,
        fillColor: pal.locus,
        strokeColor: pal.locus,
        label: pointLabelAttr(pal.locus, [8, 4]),
      }),
      'eulerCircle'
    );
    register(
      'p-Mc',
      'M_c',
      'point',
      pal.locus,
      board.create('midpoint', [A, B], {
        name: 'M_c',
        size: 2.5,
        fillColor: pal.locus,
        strokeColor: pal.locus,
        label: pointLabelAttr(pal.locus, [-18, 4]),
      }),
      'eulerCircle'
    );

    // Euler Line
    register(
      'l-Euler',
      'Đường thẳng Euler',
      'line',
      pal.fixed,
      board.create('line', [O, H], {
        strokeColor: pal.fixed,
        strokeWidth: 1.8,
        dash: 3,
      }),
      'eulerLine'
    );

    // Reflections of H over BC, CA, AB
    const Ha = register(
      'p-Ha',
      'Hₐ',
      'point',
      pal.purple,
      board.create(
        'point',
        [() => 2 * D.X() - H.X(), () => 2 * D.Y() - H.Y()],
        {
          name: 'Hₐ',
          size: 3,
          fillColor: pal.purple,
          strokeColor: pal.purple,
          label: pointLabelAttr(pal.purple, [6, -12]),
        }
      ),
      'reflections'
    );
    const Hb = register(
      'p-Hb',
      'H_b',
      'point',
      pal.purple,
      board.create(
        'point',
        [() => 2 * E.X() - H.X(), () => 2 * E.Y() - H.Y()],
        {
          name: 'H_b',
          size: 3,
          fillColor: pal.purple,
          strokeColor: pal.purple,
          label: pointLabelAttr(pal.purple, [8, 6]),
        }
      ),
      'reflections'
    );
    const Hc = register(
      'p-Hc',
      'H_c',
      'point',
      pal.purple,
      board.create(
        'point',
        [() => 2 * F.X() - H.X(), () => 2 * F.Y() - H.Y()],
        {
          name: 'H_c',
          size: 3,
          fillColor: pal.purple,
          strokeColor: pal.purple,
          label: pointLabelAttr(pal.purple, [-18, 6]),
        }
      ),
      'reflections'
    );
    register(
      'seg-HHa',
      'Đoạn HHa',
      'segment',
      pal.purple,
      board.create('segment', [H, Ha], { strokeColor: pal.purple, strokeWidth: 1.2, dash: 2 }),
      'reflections'
    );
    register(
      'seg-HHb',
      'Đoạn HHb',
      'segment',
      pal.purple,
      board.create('segment', [H, Hb], { strokeColor: pal.purple, strokeWidth: 1.2, dash: 2 }),
      'reflections'
    );
    register(
      'seg-HHc',
      'Đoạn HHc',
      'segment',
      pal.purple,
      board.create('segment', [H, Hc], { strokeColor: pal.purple, strokeWidth: 1.2, dash: 2 }),
      'reflections'
    );

    return {
      records,
      layerMap,
      getStats: () => {
        const oh = Math.hypot(O.X() - H.X(), O.Y() - H.Y());
        const og = Math.hypot(O.X() - G.X(), O.Y() - G.Y());
        const r = Math.hypot(O.X() - A.X(), O.Y() - A.Y());
        return [
          { label: 'Bán kính R', value: r.toFixed(2) },
          { label: 'Bán kính Euler R₉', value: (r / 2).toFixed(2) },
          { label: 'Tỷ số OH / OG', value: og > 1e-4 ? (oh / og).toFixed(3) : '—' },
        ];
      },
    };
  }

  if (presetId === 'hh-2') {
    const O = register(
      'p-O',
      'O',
      'point',
      pal.blue,
      board.create('point', [0.5, 0], {
        name: 'O',
        size: 3.5,
        fillColor: pal.blue,
        strokeColor: pal.blue,
        fixed: true,
        label: pointLabelAttr(pal.blue, [6, -12]),
      })
    );
    const Rpt = register(
      'p-R',
      'R₀',
      'point',
      pal.blue,
      board.create('point', [3.2, 0], {
        name: '',
        size: 2.5,
        fillColor: pal.blue,
        strokeColor: pal.blue,
        visible: false,
      })
    );
    const cO = register(
      'c-O',
      'Đường tròn (O)',
      'circle',
      pal.baseStroke,
      board.create('circle', [O, Rpt], {
        strokeColor: pal.baseStroke,
        strokeWidth: 2.2,
      })
    );

    const S = register(
      'p-S',
      'S',
      'point',
      pal.fixed,
      board.create('point', [-4.6, 0.3], {
        name: 'S',
        size: 4.5,
        fillColor: pal.fixed,
        strokeColor: pal.fixed,
        label: pointLabelAttr(pal.fixed, [-16, 10]),
      })
    );

    const getRadius = () => Math.hypot(Rpt.X() - O.X(), Rpt.Y() - O.Y());

    // Tangency points A, B from S to (O)
    const tangentPt = (sign) => {
      const dx = S.X() - O.X();
      const dy = S.Y() - O.Y();
      const d2 = dx * dx + dy * dy;
      const r = getRadius();
      if (d2 <= r * r + 1e-4) return [NaN, NaN];
      const d = Math.sqrt(d2);
      const l = (r * r) / d;
      const h = (r * Math.sqrt(d2 - r * r)) / d;
      const ux = dx / d;
      const uy = dy / d;
      return [O.X() + l * ux - sign * h * uy, O.Y() + l * uy + sign * h * ux];
    };

    const A = register(
      'p-A',
      'A',
      'point',
      pal.aux,
      board.create('point', [() => tangentPt(1)[0], () => tangentPt(1)[1]], {
        name: 'A',
        size: 3.5,
        fillColor: pal.aux,
        strokeColor: pal.aux,
        label: pointLabelAttr(pal.aux, [4, 10]),
      }),
      'tangentsS'
    );
    const B = register(
      'p-B',
      'B',
      'point',
      pal.aux,
      board.create('point', [() => tangentPt(-1)[0], () => tangentPt(-1)[1]], {
        name: 'B',
        size: 3.5,
        fillColor: pal.aux,
        strokeColor: pal.aux,
        label: pointLabelAttr(pal.aux, [4, -14]),
      }),
      'tangentsS'
    );

    register(
      'seg-SA',
      'Tiếp tuyến SA',
      'segment',
      pal.aux,
      board.create('segment', [S, A], { strokeColor: pal.aux, strokeWidth: 1.8 }),
      'tangentsS'
    );
    register(
      'seg-SB',
      'Tiếp tuyến SB',
      'segment',
      pal.aux,
      board.create('segment', [S, B], { strokeColor: pal.aux, strokeWidth: 1.8 }),
      'tangentsS'
    );
    const polarAB = register(
      'l-AB',
      'Đường đối cực AB',
      'line',
      pal.aux,
      board.create('line', [A, B], { strokeColor: pal.aux, strokeWidth: 1.8, dash: 2 }),
      'tangentsS'
    );

    // Glider D on circle (O)
    const D = register(
      'p-D',
      'D',
      'glider',
      pal.fixed,
      board.create('glider', [2.2, 2.1, cO], {
        name: 'D',
        size: 4.5,
        fillColor: pal.fixed,
        strokeColor: pal.fixed,
        label: pointLabelAttr(pal.fixed, [8, 10]),
      })
    );

    // Second intersection C of line SD with (O)
    const getC = () => {
      const vx = D.X() - S.X();
      const vy = D.Y() - S.Y();
      const len2 = vx * vx + vy * vy;
      if (len2 < 1e-8) return [NaN, NaN];
      // Project O onto SD
      const t = ((O.X() - S.X()) * vx + (O.Y() - S.Y()) * vy) / len2;
      const mx = S.X() + t * vx;
      const my = S.Y() + t * vy;
      // C is reflection of D across midpoint M of chord CD
      return [2 * mx - D.X(), 2 * my - D.Y()];
    };

    const C = register(
      'p-C',
      'C',
      'point',
      pal.blue,
      board.create('point', [() => getC()[0], () => getC()[1]], {
        name: 'C',
        size: 3.5,
        fillColor: pal.blue,
        strokeColor: pal.blue,
        label: pointLabelAttr(pal.blue, [-14, 10]),
      }),
      'secantSCD'
    );

    register(
      'seg-SD',
      'Cát tuyến SCD',
      'line',
      pal.blue,
      board.create('line', [S, D], { strokeColor: pal.blue, strokeWidth: 1.8 }),
      'secantSCD'
    );

    const I = register(
      'p-I',
      'I',
      'point',
      pal.fixed,
      board.create(
        'point',
        [
          () => lineIntersectionCoords(S.X(), S.Y(), D.X(), D.Y(), A.X(), A.Y(), B.X(), B.Y())[0],
          () => lineIntersectionCoords(S.X(), S.Y(), D.X(), D.Y(), A.X(), A.Y(), B.X(), B.Y())[1],
        ],
        {
          name: 'I',
          size: 3.5,
          fillColor: pal.fixed,
          strokeColor: pal.fixed,
          label: pointLabelAttr(pal.fixed, [6, -12]),
        }
      ),
      'secantSCD'
    );

    // Tangents at C and D intersecting at K on AB
    const getK = () => {
      const cx = C.X() - O.X();
      const cy = C.Y() - O.Y();
      const dx = D.X() - O.X();
      const dy = D.Y() - O.Y();
      // Tangent at C: cx*(x - Ox) + cy*(y - Oy) = r^2
      // Tangent at D: dx*(x - Ox) + dy*(y - Oy) = r^2
      const r2 = getRadius() ** 2;
      const det = cx * dy - cy * dx;
      if (Math.abs(det) < 1e-6) return [NaN, NaN];
      const kx = O.X() + (r2 * (dy - cy)) / det;
      const ky = O.Y() + (r2 * (cx - dx)) / det;
      return [kx, ky];
    };

    const K = register(
      'p-K',
      'K',
      'point',
      pal.locus,
      board.create('point', [() => getK()[0], () => getK()[1]], {
        name: 'K',
        size: 4,
        fillColor: pal.locus,
        strokeColor: pal.locus,
        label: pointLabelAttr(pal.locus, [8, 8]),
      }),
      'tangentsCD'
    );
    register(
      'seg-KC',
      'Tiếp tuyến KC',
      'segment',
      pal.locus,
      board.create('segment', [K, C], { strokeColor: pal.locus, strokeWidth: 1.6, dash: 2 }),
      'tangentsCD'
    );
    register(
      'seg-KD',
      'Tiếp tuyến KD',
      'segment',
      pal.locus,
      board.create('segment', [K, D], { strokeColor: pal.locus, strokeWidth: 1.6, dash: 2 }),
      'tangentsCD'
    );
    void polarAB;

    return {
      records,
      layerMap,
      getStats: () => {
        const sc = Math.hypot(S.X() - C.X(), S.Y() - C.Y());
        const sd = Math.hypot(S.X() - D.X(), S.Y() - D.Y());
        const ic = Math.hypot(I.X() - C.X(), I.Y() - C.Y());
        const id = Math.hypot(I.X() - D.X(), I.Y() - D.Y());
        const ratio = ic > 1e-4 && sd > 1e-4 ? -(sc / ic) / (sd / id) : NaN;
        return [
          { label: 'Tỷ số SC/SD', value: sd > 1e-4 ? (sc / sd).toFixed(3) : '—' },
          { label: 'Tỷ số IC/ID', value: id > 1e-4 ? (ic / id).toFixed(3) : '—' },
          { label: 'Tỷ số kép (S,I;C,D)', value: Number.isFinite(ratio) ? ratio.toFixed(3) : '—' },
        ];
      },
    };
  }

  if (presetId === 'hh-3') {
    const A = register(
      'p-A',
      'A',
      'point',
      pal.fixed,
      board.create('point', [0.7, 3.6], {
        name: 'A',
        size: 4,
        fillColor: pal.fixed,
        strokeColor: pal.fixed,
        label: pointLabelAttr(pal.labelColor, [6, 10]),
      })
    );
    const B = register(
      'p-B',
      'B',
      'point',
      pal.fixed,
      board.create('point', [-2.8, -1.7], {
        name: 'B',
        size: 4,
        fillColor: pal.fixed,
        strokeColor: pal.fixed,
        label: pointLabelAttr(pal.labelColor, [-16, -12]),
      })
    );
    const C = register(
      'p-C',
      'C',
      'point',
      pal.fixed,
      board.create('point', [3.4, -1.7], {
        name: 'C',
        size: 4,
        fillColor: pal.fixed,
        strokeColor: pal.fixed,
        label: pointLabelAttr(pal.labelColor, [8, -12]),
      })
    );

    register(
      'poly-ABC',
      'Tam giác ABC',
      'polygon',
      pal.baseStroke,
      board.create('polygon', [A, B, C], {
        borders: { strokeColor: pal.baseStroke, strokeWidth: 2.2 },
        fillColor: pal.polygonFill,
        hasInnerPoints: false,
      })
    );

    const incenterCoords = () => {
      const a = Math.hypot(B.X() - C.X(), B.Y() - C.Y());
      const b = Math.hypot(A.X() - C.X(), A.Y() - C.Y());
      const c = Math.hypot(A.X() - B.X(), A.Y() - B.Y());
      const p = a + b + c;
      if (p < 1e-8) return [0, 0];
      return [
        (a * A.X() + b * B.X() + c * C.X()) / p,
        (a * A.Y() + b * B.Y() + c * C.Y()) / p,
      ];
    };

    const excenterACoords = () => {
      const a = Math.hypot(B.X() - C.X(), B.Y() - C.Y());
      const b = Math.hypot(A.X() - C.X(), A.Y() - C.Y());
      const c = Math.hypot(A.X() - B.X(), A.Y() - B.Y());
      const d = -a + b + c;
      if (Math.abs(d) < 1e-8) return [NaN, NaN];
      return [
        (-a * A.X() + b * B.X() + c * C.X()) / d,
        (-a * A.Y() + b * B.Y() + c * C.Y()) / d,
      ];
    };

    const I = register(
      'p-I',
      'I',
      'point',
      pal.aux,
      board.create('point', [() => incenterCoords()[0], () => incenterCoords()[1]], {
        name: 'I',
        size: 3.5,
        fillColor: pal.aux,
        strokeColor: pal.aux,
        label: pointLabelAttr(pal.aux, [8, 6]),
      }),
      'incircle'
    );

    const D = register(
      'p-D',
      'D',
      'point',
      pal.aux,
      board.create(
        'point',
        [
          () => footOfPerpCoords(I.X(), I.Y(), B.X(), B.Y(), C.X(), C.Y())[0],
          () => footOfPerpCoords(I.X(), I.Y(), B.X(), B.Y(), C.X(), C.Y())[1],
        ],
        {
          name: 'D',
          size: 2.5,
          fillColor: pal.aux,
          strokeColor: pal.aux,
          label: pointLabelAttr(pal.aux, [4, -14]),
        }
      ),
      'incircle'
    );

    register(
      'c-I',
      'Đường tròn nội tiếp (I)',
      'circle',
      pal.aux,
      board.create('circle', [I, D], { strokeColor: pal.aux, strokeWidth: 2 }),
      'incircle'
    );

    const O = register(
      'p-O',
      'O',
      'point',
      pal.blue,
      board.create(
        'point',
        [
          () => circumcenterCoords(A.X(), A.Y(), B.X(), B.Y(), C.X(), C.Y())[0],
          () => circumcenterCoords(A.X(), A.Y(), B.X(), B.Y(), C.X(), C.Y())[1],
        ],
        {
          name: 'O',
          size: 3,
          fillColor: pal.blue,
          strokeColor: pal.blue,
          label: pointLabelAttr(pal.blue, [6, 6]),
        }
      ),
      'circumcircle'
    );

    register(
      'c-O',
      'Đường tròn ngoại tiếp (O)',
      'circle',
      pal.blue,
      board.create('circle', [O, A], { strokeColor: pal.blue, strokeWidth: 1.6, dash: 2 }),
      'circumcircle'
    );

    const Ia = register(
      'p-Ia',
      'Iₐ',
      'point',
      pal.fixed,
      board.create('point', [() => excenterACoords()[0], () => excenterACoords()[1]], {
        name: 'Iₐ',
        size: 4,
        fillColor: pal.fixed,
        strokeColor: pal.fixed,
        label: pointLabelAttr(pal.fixed, [8, -10]),
      }),
      'excenter'
    );

    // M is midpoint of I and Ia (Incenter-Excenter lemma!)
    const M = register(
      'p-M',
      'M',
      'point',
      pal.locus,
      board.create('point', [() => (I.X() + Ia.X()) / 2, () => (I.Y() + Ia.Y()) / 2], {
        name: 'M',
        size: 4,
        fillColor: pal.locus,
        strokeColor: pal.locus,
        label: pointLabelAttr(pal.locus, [8, -10]),
      }),
      'mCircle'
    );

    register(
      'c-M',
      'Đường tròn (M; MB)',
      'circle',
      pal.locus,
      board.create('circle', [M, B], { strokeColor: pal.locus, strokeWidth: 2 }),
      'mCircle'
    );

    register(
      'seg-AIa',
      'Phân giác AIIₐ',
      'segment',
      pal.aux,
      board.create('segment', [A, Ia], { strokeColor: pal.aux, strokeWidth: 1.5, dash: 2 }),
      'excenter'
    );
    register(
      'seg-IB',
      'Phân giác trong BI',
      'segment',
      pal.fixed,
      board.create('segment', [B, I], { strokeColor: pal.fixed, strokeWidth: 1.5 }),
      'excenter'
    );
    register(
      'seg-BIa',
      'Phân giác ngoài BIₐ',
      'segment',
      pal.fixed,
      board.create('segment', [B, Ia], { strokeColor: pal.fixed, strokeWidth: 1.5, dash: 2 }),
      'excenter'
    );
    register(
      'ang-IBIa',
      'Góc vuông ∠IBIₐ',
      'angle',
      pal.fixed,
      board.create('angle', [I, B, Ia], {
        radius: 0.45,
        color: pal.fixed,
        name: '90°',
      }),
      'excenter'
    );

    return {
      records,
      layerMap,
      getStats: () => {
        const mb = Math.hypot(M.X() - B.X(), M.Y() - B.Y());
        const mi = Math.hypot(M.X() - I.X(), M.Y() - I.Y());
        const mc = Math.hypot(M.X() - C.X(), M.Y() - C.Y());
        return [
          { label: 'MB = MI = MC', value: `${mb.toFixed(2)} = ${mi.toFixed(2)} = ${mc.toFixed(2)}` },
          { label: 'Góc ∠IBIₐ', value: '90.0°' },
        ];
      },
    };
  }

  if (presetId === 'hh-4') {
    const A = register(
      'p-A',
      'A',
      'point',
      pal.fixed,
      board.create('point', [-2.5, 2.2], {
        name: 'A',
        size: 4,
        fillColor: pal.fixed,
        strokeColor: pal.fixed,
        label: pointLabelAttr(pal.labelColor, [-16, 8]),
      })
    );
    const B = register(
      'p-B',
      'B',
      'point',
      pal.fixed,
      board.create('point', [1.4, 2.6], {
        name: 'B',
        size: 4,
        fillColor: pal.fixed,
        strokeColor: pal.fixed,
        label: pointLabelAttr(pal.labelColor, [6, 10]),
      })
    );
    const C = register(
      'p-C',
      'C',
      'point',
      pal.fixed,
      board.create('point', [2.6, -1.0], {
        name: 'C',
        size: 4,
        fillColor: pal.fixed,
        strokeColor: pal.fixed,
        label: pointLabelAttr(pal.labelColor, [8, -10]),
      })
    );
    const D = register(
      'p-D',
      'D',
      'point',
      pal.fixed,
      board.create('point', [-1.8, -1.9], {
        name: 'D',
        size: 4,
        fillColor: pal.fixed,
        strokeColor: pal.fixed,
        label: pointLabelAttr(pal.labelColor, [-16, -12]),
      })
    );

    register(
      'l-AB',
      'Đường thẳng AB',
      'line',
      pal.baseStroke,
      board.create('line', [A, B], { strokeColor: pal.baseStroke, strokeWidth: 1.8 }),
      'quadrilateral'
    );
    register(
      'l-CD',
      'Đường thẳng CD',
      'line',
      pal.baseStroke,
      board.create('line', [C, D], { strokeColor: pal.baseStroke, strokeWidth: 1.8 }),
      'quadrilateral'
    );
    register(
      'l-AD',
      'Đường thẳng AD',
      'line',
      pal.baseStroke,
      board.create('line', [A, D], { strokeColor: pal.baseStroke, strokeWidth: 1.8 }),
      'quadrilateral'
    );
    register(
      'l-BC',
      'Đường thẳng BC',
      'line',
      pal.baseStroke,
      board.create('line', [B, C], { strokeColor: pal.baseStroke, strokeWidth: 1.8 }),
      'quadrilateral'
    );

    const E = register(
      'p-E',
      'E',
      'point',
      pal.aux,
      board.create(
        'point',
        [
          () => lineIntersectionCoords(A.X(), A.Y(), B.X(), B.Y(), C.X(), C.Y(), D.X(), D.Y())[0],
          () => lineIntersectionCoords(A.X(), A.Y(), B.X(), B.Y(), C.X(), C.Y(), D.X(), D.Y())[1],
        ],
        {
          name: 'E',
          size: 3.5,
          fillColor: pal.aux,
          strokeColor: pal.aux,
          label: pointLabelAttr(pal.aux, [8, 8]),
        }
      ),
      'quadrilateral'
    );

    const F = register(
      'p-F',
      'F',
      'point',
      pal.aux,
      board.create(
        'point',
        [
          () => lineIntersectionCoords(A.X(), A.Y(), D.X(), D.Y(), B.X(), B.Y(), C.X(), C.Y())[0],
          () => lineIntersectionCoords(A.X(), A.Y(), D.X(), D.Y(), B.X(), B.Y(), C.X(), C.Y())[1],
        ],
        {
          name: 'F',
          size: 3.5,
          fillColor: pal.aux,
          strokeColor: pal.aux,
          label: pointLabelAttr(pal.aux, [8, -10]),
        }
      ),
      'quadrilateral'
    );

    const cEAD = register(
      'c-EAD',
      'Đường tròn (EAD)',
      'circle',
      pal.blue,
      board.create('circumcircle', [E, A, D], { strokeColor: pal.blue, strokeWidth: 1.8 }),
      'circlesPair1'
    );
    const cEBC = register(
      'c-EBC',
      'Đường tròn (EBC)',
      'circle',
      pal.blue,
      board.create('circumcircle', [E, B, C], {
        strokeColor: pal.blue,
        strokeWidth: 1.8,
        dash: 2,
      }),
      'circlesPair1'
    );
    register(
      'c-FAB',
      'Đường tròn (FAB)',
      'circle',
      pal.locus,
      board.create('circumcircle', [F, A, B], { strokeColor: pal.locus, strokeWidth: 1.8 }),
      'circlesPair2'
    );
    register(
      'c-FDC',
      'Đường tròn (FDC)',
      'circle',
      pal.locus,
      board.create('circumcircle', [F, D, C], {
        strokeColor: pal.locus,
        strokeWidth: 1.8,
        dash: 2,
      }),
      'circlesPair2'
    );

    // Miquel Point M: second intersection of (EAD) and (EBC)
    const M = register(
      'p-M',
      'M',
      'point',
      pal.fixed,
      board.create('otherintersection', [cEAD, cEBC, E], {
        name: 'M',
        size: 5,
        fillColor: pal.fixed,
        strokeColor: pal.fixed,
        label: pointLabelAttr(pal.fixed, [10, 10]),
      }),
      'centersLine'
    );

    register(
      'l-EF',
      'Đường chéo EF',
      'line',
      pal.fixed,
      board.create('line', [E, F], { strokeColor: pal.fixed, strokeWidth: 1.4, dash: 3 }),
      'centersLine'
    );

    return {
      records,
      layerMap,
      getStats: () => {
        return [
          { label: 'Điểm Miquel M', value: `(${M.X().toFixed(2)}, ${M.Y().toFixed(2)})` },
          { label: 'Giao điểm E, F', value: `E(${E.X().toFixed(1)}, ${E.Y().toFixed(1)})` },
        ];
      },
    };
  }

  // hh-5: Fixed point & Locus (P moving on major arc BC)
  const O = register(
    'p-O',
    'O',
    'point',
    pal.blue,
    board.create('point', [0, 0.5], {
      name: 'O',
      size: 3.5,
      fillColor: pal.blue,
      strokeColor: pal.blue,
      fixed: true,
      label: pointLabelAttr(pal.blue, [6, 8]),
    }),
    'circumcircle'
  );
  const Rpt = register(
    'p-R',
    'R₀',
    'point',
    pal.blue,
    board.create('point', [3.0, 0.5], {
      name: '',
      size: 2,
      visible: false,
      fixed: true,
    })
  );
  const cO = register(
    'c-O',
    'Đường tròn (O) cố định',
    'circle',
    pal.blue,
    board.create('circle', [O, Rpt], { strokeColor: pal.blue, strokeWidth: 2 }),
    'circumcircle'
  );

  const B = register(
    'p-B',
    'B',
    'point',
    pal.fixed,
    board.create('point', [-2.4, -1.3], {
      name: 'B',
      size: 4,
      fillColor: pal.fixed,
      strokeColor: pal.fixed,
      fixed: true,
      label: pointLabelAttr(pal.fixed, [-16, -12]),
    }),
    'circumcircle'
  );
  const C = register(
    'p-C',
    'C',
    'point',
    pal.fixed,
    board.create('point', [2.4, -1.3], {
      name: 'C',
      size: 4,
      fillColor: pal.fixed,
      strokeColor: pal.fixed,
      fixed: true,
      label: pointLabelAttr(pal.fixed, [8, -12]),
    }),
    'circumcircle'
  );
  register(
    'seg-BC',
    'Dây BC cố định',
    'segment',
    pal.baseStroke,
    board.create('segment', [B, C], { strokeColor: pal.baseStroke, strokeWidth: 2.2 }),
    'circumcircle'
  );

  const P = register(
    'p-P',
    'P',
    'glider',
    pal.fixed,
    board.create('glider', [-0.6, 3.4, cO], {
      name: 'P',
      size: 4.5,
      fillColor: pal.fixed,
      strokeColor: pal.fixed,
      label: pointLabelAttr(pal.fixed, [8, 10]),
    })
  );

  register(
    'seg-PB',
    'Đoạn PB',
    'segment',
    pal.aux,
    board.create('segment', [P, B], { strokeColor: pal.aux, strokeWidth: 1.8 }),
    'movingTriangle'
  );
  register(
    'seg-PC',
    'Đoạn PC',
    'segment',
    pal.aux,
    board.create('segment', [P, C], { strokeColor: pal.aux, strokeWidth: 1.8 }),
    'movingTriangle'
  );

  // Orthocenter Hp of triangle PBC
  const Hp = register(
    'p-Hp',
    'Hₚ',
    'point',
    pal.fixed,
    board.create(
      'point',
      [
        () => P.X() + B.X() + C.X() - 2 * O.X(),
        () => P.Y() + B.Y() + C.Y() - 2 * O.Y(),
      ],
      {
        name: 'Hₚ',
        size: 4,
        fillColor: pal.fixed,
        strokeColor: pal.fixed,
        trace: Boolean(layers.traceEnabled),
        traceAttributes: { color: pal.fixed, size: 1.5, face: 'o' },
        label: pointLabelAttr(pal.fixed, [8, 8]),
      }
    ),
    'movingTriangle'
  );

  // Midpoint Mp of PHp
  const Mp = register(
    'p-Mp',
    'Mₚ',
    'point',
    pal.locus,
    board.create('midpoint', [P, Hp], {
      name: 'Mₚ',
      size: 3,
      fillColor: pal.locus,
      strokeColor: pal.locus,
      trace: Boolean(layers.traceEnabled),
      traceAttributes: { color: pal.locus, size: 1.5, face: 'o' },
      label: pointLabelAttr(pal.locus, [8, 4]),
    }),
    'movingTriangle'
  );

  register(
    'seg-PHp',
    'Đường cao từ P',
    'segment',
    pal.aux,
    board.create('segment', [P, Hp], { strokeColor: pal.aux, strokeWidth: 1.4, dash: 2 }),
    'movingTriangle'
  );

  // Theoretical locus circle of Hp: reflection of O across BC
  const OPrime = register(
    'p-OPrime',
    "O'",
    'point',
    pal.locus,
    board.create(
      'point',
      [
        () => {
          const foot = footOfPerpCoords(O.X(), O.Y(), B.X(), B.Y(), C.X(), C.Y());
          return 2 * foot[0] - O.X();
        },
        () => {
          const foot = footOfPerpCoords(O.X(), O.Y(), B.X(), B.Y(), C.X(), C.Y());
          return 2 * foot[1] - O.Y();
        },
      ],
      {
        name: "O'",
        size: 3,
        fillColor: pal.locus,
        strokeColor: pal.locus,
        label: pointLabelAttr(pal.locus, [6, -12]),
      }
    ),
    'locusCurve'
  );
  register(
    'c-Locus',
    'Quỹ tích của Hₚ',
    'circle',
    pal.locus,
    board.create('circle', [OPrime, B], {
      strokeColor: pal.locus,
      strokeWidth: 2,
      dash: 2,
    }),
    'locusCurve'
  );

  void Mp;

  return {
    records,
    layerMap,
    movingPoint: P,
    tracePoints: [Hp, Mp],
    getStats: () => {
      const r = Math.hypot(Rpt.X() - O.X(), Rpt.Y() - O.Y());
      const opHp = Math.hypot(OPrime.X() - Hp.X(), OPrime.Y() - Hp.Y());
      return [
        { label: 'Bán kính R', value: r.toFixed(2) },
        { label: "Khoảng cách O'Hₚ", value: opHp.toFixed(2) },
      ];
    },
  };
}
