import JXG from 'jsxgraph';

// Declarative builder for user-constructed geometry objects on JSXGraph board

export function nextPointName(existingNames) {
  const letters = 'PQRSTUVWXYZABCDEFGHIJKLMNO';
  for (let i = 0; i < letters.length; i++) {
    if (!existingNames.has(letters[i])) return letters[i];
  }
  let idx = 1;
  while (existingNames.has(`P_${idx}`)) idx++;
  return `P_${idx}`;
}

function labelStyle(color) {
  return {
    color,
    offset: [8, 8],
    fontSize: 14,
    cssClass: 'jxg-math-label',
    highlightCssClass: 'jxg-math-label',
    useMathJax: false,
  };
}

function footOnLine(px, py, l) {
  const p1 = l.point1;
  const p2 = l.point2;
  const ax = p1.X();
  const ay = p1.Y();
  const bx = p2.X();
  const by = p2.Y();
  const dx = bx - ax;
  const dy = by - ay;
  const len2 = dx * dx + dy * dy;
  if (len2 < 1e-10) return [ax, ay];
  const t = ((px - ax) * dx + (py - ay) * dy) / len2;
  return [ax + t * dx, ay + t * dy];
}

export function buildUserSpecsOnBoard(board, specs, elementMap, isDark) {
  const defaultColor = isDark ? '#F1F5F9' : '#0F172A';
  const auxColor = isDark ? '#2DD4BF' : '#0F766E';
  const locusColor = isDark ? '#FBBF24' : '#D97706';
  const fixedColor = isDark ? '#FB7185' : '#BE123C';
  const polyFill = isDark ? 'rgba(45, 212, 191, 0.12)' : 'rgba(15, 118, 110, 0.08)';

  const createdRecords = [];
  const getEl = (id) => elementMap.get(id);

  for (const spec of specs) {
    const color =
      spec.color ||
      (spec.kind === 'perpendicular' ||
      spec.kind === 'parallel' ||
      spec.kind === 'bisector' ||
      spec.kind === 'tangent' ||
      spec.kind === 'perpBisector'
        ? auxColor
        : spec.kind === 'verify' || spec.kind === 'angle' || spec.kind === 'diameterCircle'
          ? locusColor
          : spec.kind === 'intersect' || spec.kind === 'midpoint' || spec.kind === 'reflect'
            ? fixedColor
            : defaultColor);

    const visible = spec.visible !== false;
    let jxgEl = null;

    try {
      if (spec.kind === 'point') {
        jxgEl = board.create('point', [spec.x, spec.y], {
          name: spec.name,
          size: 4,
          fillColor: color,
          strokeColor: color,
          visible,
          label: labelStyle(color),
        });
      } else if (spec.kind === 'glider') {
        const host = getEl(spec.hostId);
        if (host) {
          jxgEl = board.create('glider', [spec.x, spec.y, host], {
            name: spec.name,
            size: 4,
            fillColor: color,
            strokeColor: color,
            visible,
            label: labelStyle(color),
          });
        }
      } else if (spec.kind === 'segment') {
        const p1 = getEl(spec.p1);
        const p2 = getEl(spec.p2);
        if (p1 && p2) {
          jxgEl = board.create('segment', [p1, p2], {
            strokeColor: color,
            strokeWidth: 2,
            visible,
          });
        }
      } else if (spec.kind === 'line') {
        const p1 = getEl(spec.p1);
        const p2 = getEl(spec.p2);
        if (p1 && p2) {
          jxgEl = board.create('line', [p1, p2], {
            strokeColor: color,
            strokeWidth: 1.8,
            visible,
          });
        }
      } else if (spec.kind === 'ray') {
        const p1 = getEl(spec.p1);
        const p2 = getEl(spec.p2);
        if (p1 && p2) {
          jxgEl = board.create('line', [p1, p2], {
            straightFirst: false,
            straightLast: true,
            strokeColor: color,
            strokeWidth: 1.8,
            visible,
          });
        }
      } else if (spec.kind === 'polygon') {
        const pts = (spec.pointIds || []).map(getEl).filter(Boolean);
        if (pts.length >= 3) {
          jxgEl = board.create('polygon', pts, {
            borders: { strokeColor: color, strokeWidth: 2 },
            fillColor: polyFill,
            hasInnerPoints: false,
            visible,
          });
        }
      } else if (spec.kind === 'circle') {
        const center = getEl(spec.center);
        const through = getEl(spec.through);
        if (center && through) {
          jxgEl = board.create('circle', [center, through], {
            strokeColor: color,
            strokeWidth: 2,
            visible,
          });
        }
      } else if (spec.kind === 'circleRadius') {
        const center = getEl(spec.center);
        if (center && Number.isFinite(spec.radius) && spec.radius > 0) {
          jxgEl = board.create('circle', [center, spec.radius], {
            strokeColor: color,
            strokeWidth: 2,
            visible,
          });
        }
      } else if (spec.kind === 'diameterCircle') {
        const p1 = getEl(spec.p1);
        const p2 = getEl(spec.p2);
        if (p1 && p2) {
          const mid = board.create('midpoint', [p1, p2], {
            visible: false,
            name: '',
          });
          jxgEl = board.create('circle', [mid, p1], {
            strokeColor: color,
            strokeWidth: 2,
            dash: 2,
            visible,
          });
        }
      } else if (spec.kind === 'circumcircle') {
        const p1 = getEl(spec.p1);
        const p2 = getEl(spec.p2);
        const p3 = getEl(spec.p3);
        if (p1 && p2 && p3) {
          jxgEl = board.create('circumcircle', [p1, p2, p3], {
            strokeColor: color,
            strokeWidth: 2,
            visible,
          });
        }
      } else if (spec.kind === 'perpendicular') {
        const pt = getEl(spec.pointId);
        const line = getEl(spec.lineId);
        if (pt && line) {
          jxgEl = board.create('perpendicular', [line, pt], {
            strokeColor: color,
            strokeWidth: 1.7,
            dash: 2,
            visible,
          });
          // Automatic right-angle marker at foot of perpendicular
          const footPt = board.create(
            'point',
            [() => footOnLine(pt.X(), pt.Y(), line)[0], () => footOnLine(pt.X(), pt.Y(), line)[1]],
            { visible: false, name: '' }
          );
          const armPt = board.create(
            'point',
            [
              () => {
                const [hx, hy] = [footPt.X(), footPt.Y()];
                const dx = pt.X() - hx;
                const dy = pt.Y() - hy;
                if (Math.hypot(dx, dy) > 1e-4) return pt.X();
                const ly = line.point2.Y() - line.point1.Y();
                return hx - ly;
              },
              () => {
                const [hx, hy] = [footPt.X(), footPt.Y()];
                const dx = pt.X() - hx;
                const dy = pt.Y() - hy;
                if (Math.hypot(dx, dy) > 1e-4) return pt.Y();
                const lx = line.point2.X() - line.point1.X();
                return hy + lx;
              },
            ],
            { visible: false, name: '' }
          );
          board.create('angle', [armPt, footPt, line.point1], {
            radius: 0.32,
            orthoType: 'square',
            color,
            name: '',
            withLabel: false,
            highlight: false,
            visible,
          });
        }
      } else if (spec.kind === 'perpBisector') {
        const p1 = getEl(spec.p1);
        const p2 = getEl(spec.p2);
        if (p1 && p2) {
          const mid = board.create('midpoint', [p1, p2], {
            visible: false,
            name: '',
          });
          const dirPt = board.create(
            'point',
            [() => mid.X() - (p2.Y() - p1.Y()), () => mid.Y() + (p2.X() - p1.X())],
            { visible: false, name: '' }
          );
          jxgEl = board.create('line', [mid, dirPt], {
            strokeColor: color,
            strokeWidth: 1.7,
            dash: 2,
            visible,
          });
          board.create('angle', [dirPt, mid, p1], {
            radius: 0.3,
            orthoType: 'square',
            color,
            name: '',
            withLabel: false,
            highlight: false,
            visible,
          });
        }
      } else if (spec.kind === 'parallel') {
        const pt = getEl(spec.pointId);
        const line = getEl(spec.lineId);
        if (pt && line) {
          jxgEl = board.create('parallel', [line, pt], {
            strokeColor: color,
            strokeWidth: 1.7,
            dash: 2,
            visible,
          });
        }
      } else if (spec.kind === 'midpoint') {
        const p1 = getEl(spec.p1);
        const p2 = getEl(spec.p2);
        if (p1 && p2) {
          jxgEl = board.create('midpoint', [p1, p2], {
            name: spec.name,
            size: 3.5,
            fillColor: color,
            strokeColor: color,
            visible,
            label: labelStyle(color),
          });
        }
      } else if (spec.kind === 'reflect') {
        const pt = getEl(spec.pointId);
        const target = getEl(spec.targetId);
        if (pt && target) {
          if (spec.targetKind === 'point') {
            jxgEl = board.create(
              'point',
              [() => 2 * target.X() - pt.X(), () => 2 * target.Y() - pt.Y()],
              {
                name: spec.name,
                size: 4,
                fillColor: color,
                strokeColor: color,
                visible,
                label: labelStyle(color),
              }
            );
          } else {
            jxgEl = board.create(
              'point',
              [
                () => 2 * footOnLine(pt.X(), pt.Y(), target)[0] - pt.X(),
                () => 2 * footOnLine(pt.X(), pt.Y(), target)[1] - pt.Y(),
              ],
              {
                name: spec.name,
                size: 4,
                fillColor: color,
                strokeColor: color,
                visible,
                label: labelStyle(color),
              }
            );
          }
        }
      } else if (spec.kind === 'bisector') {
        const p1 = getEl(spec.p1);
        const p2 = getEl(spec.p2);
        const p3 = getEl(spec.p3);
        if (p1 && p2 && p3) {
          jxgEl = board.create('bisector', [p1, p2, p3], {
            strokeColor: color,
            strokeWidth: 1.7,
            dash: 2,
            visible,
          });
        }
      } else if (spec.kind === 'tangent') {
        const pt = getEl(spec.pointId);
        const circle = getEl(spec.circleId);
        if (pt && circle) {
          const branch = spec.branch === 2 ? -1 : 1;
          const tPt = board.create(
            'point',
            [
              () => {
                const cx = circle.center.X();
                const cy = circle.center.Y();
                const r = circle.Radius();
                const dx = pt.X() - cx;
                const dy = pt.Y() - cy;
                const d2 = dx * dx + dy * dy;
                if (d2 < r * r - 1e-4) return NaN;
                if (Math.abs(d2 - r * r) <= 1e-4) return pt.X();
                const d = Math.sqrt(d2);
                const l = (r * r) / d;
                const h = (r * Math.sqrt(d2 - r * r)) / d;
                return cx + (l * dx) / d - (branch * h * dy) / d;
              },
              () => {
                const cx = circle.center.X();
                const cy = circle.center.Y();
                const r = circle.Radius();
                const dx = pt.X() - cx;
                const dy = pt.Y() - cy;
                const d2 = dx * dx + dy * dy;
                if (d2 < r * r - 1e-4) return NaN;
                if (Math.abs(d2 - r * r) <= 1e-4) return pt.Y();
                const d = Math.sqrt(d2);
                const l = (r * r) / d;
                const h = (r * Math.sqrt(d2 - r * r)) / d;
                return cy + (l * dy) / d + (branch * h * dx) / d;
              },
            ],
            {
              name: '',
              size: 2.5,
              fillColor: color,
              strokeColor: color,
              visible,
            }
          );
          jxgEl = board.create('line', [pt, tPt], {
            strokeColor: color,
            strokeWidth: 1.7,
            dash: 2,
            visible,
          });
        }
      } else if (spec.kind === 'intersect') {
        const obj1 = getEl(spec.obj1);
        const obj2 = getEl(spec.obj2);
        if (obj1 && obj2) {
          jxgEl = board.create('intersection', [obj1, obj2, spec.index || 0], {
            name: spec.name,
            size: 3.5,
            fillColor: color,
            strokeColor: color,
            visible,
            label: labelStyle(color),
          });
        }
      } else if (spec.kind === 'angle') {
        const p1 = getEl(spec.p1);
        const p2 = getEl(spec.p2);
        const p3 = getEl(spec.p3);
        if (p1 && p2 && p3) {
          jxgEl = board.create('angle', [p1, p2, p3], {
            radius: 0.65,
            color,
            visible,
            name: () => {
              const rad = JXG.Math.Geometry.rad(p1, p2, p3);
              const deg = (rad * 180) / Math.PI;
              return `${deg.toFixed(1)}°`;
            },
          });
        }
      } else if (spec.kind === 'distance') {
        const p1 = getEl(spec.p1);
        const p2 = getEl(spec.p2);
        if (p1 && p2) {
          jxgEl = board.create(
            'text',
            [
              () => (p1.X() + p2.X()) / 2,
              () => (p1.Y() + p2.Y()) / 2 + 0.25,
              () => `${Math.hypot(p1.X() - p2.X(), p1.Y() - p2.Y()).toFixed(2)}`,
            ],
            {
              fontSize: 12,
              color,
              visible,
              cssClass: 'font-mono font-bold',
            }
          );
        }
      } else if (spec.kind === 'verify') {
        const pts = (spec.pointIds || []).map(getEl).filter(Boolean);
        if (pts.length === 3) {
          const [p1, p2, p3] = pts;
          jxgEl = board.create('line', [p1, p2], {
            strokeColor: color,
            strokeWidth: 1.5,
            dash: 3,
            visible: () => {
              if (!visible) return false;
              const area2 = Math.abs(
                (p2.X() - p1.X()) * (p3.Y() - p1.Y()) - (p2.Y() - p1.Y()) * (p3.X() - p1.X())
              );
              return area2 < 0.08;
            },
          });
        } else if (pts.length === 4) {
          const [p1, p2, p3, p4] = pts;
          jxgEl = board.create('circumcircle', [p1, p2, p3], {
            strokeColor: color,
            strokeWidth: 1.8,
            dash: 3,
            visible: () => {
              if (!visible) return false;
              const d = Math.hypot(jxgEl.center.X() - p4.X(), jxgEl.center.Y() - p4.Y());
              return Math.abs(d - jxgEl.Radius()) < 0.08;
            },
          });
        }
      }
    } catch {
      // Ignore invalid construction gracefully
    }

    if (jxgEl) {
      elementMap.set(spec.id, jxgEl);
      createdRecords.push({
        id: spec.id,
        name: spec.name || spec.label || spec.id,
        type: spec.kind,
        color,
        visible,
        jxgEl,
        isPreset: false,
      });
    }
  }

  return createdRecords;
}

export function specsToGeoGebra(specs, nameLookup) {
  const getName = (id) => nameLookup.get(id) || id;
  const lines = [];
  for (const s of specs) {
    if (s.kind === 'point') {
      lines.push(`${s.name} = (${s.x.toFixed(2)}, ${s.y.toFixed(2)})`);
    } else if (s.kind === 'segment') {
      lines.push(`Segment(${getName(s.p1)}, ${getName(s.p2)})`);
    } else if (s.kind === 'line') {
      lines.push(`Line(${getName(s.p1)}, ${getName(s.p2)})`);
    } else if (s.kind === 'ray') {
      lines.push(`Ray(${getName(s.p1)}, ${getName(s.p2)})`);
    } else if (s.kind === 'polygon') {
      lines.push(`Polygon(${(s.pointIds || []).map(getName).join(', ')})`);
    } else if (s.kind === 'circle') {
      lines.push(`Circle(${getName(s.center)}, ${getName(s.through)})`);
    } else if (s.kind === 'circleRadius') {
      lines.push(`Circle(${getName(s.center)}, ${s.radius})`);
    } else if (s.kind === 'diameterCircle') {
      lines.push(`Circle(Midpoint(${getName(s.p1)}, ${getName(s.p2)}), ${getName(s.p1)})`);
    } else if (s.kind === 'circumcircle') {
      lines.push(`Circumcircle(${getName(s.p1)}, ${getName(s.p2)}, ${getName(s.p3)})`);
    } else if (s.kind === 'perpendicular') {
      lines.push(`PerpendicularLine(${getName(s.pointId)}, ${getName(s.lineId)})`);
    } else if (s.kind === 'perpBisector') {
      lines.push(`PerpendicularBisector(${getName(s.p1)}, ${getName(s.p2)})`);
    } else if (s.kind === 'parallel') {
      lines.push(`ParallelLine(${getName(s.pointId)}, ${getName(s.lineId)})`);
    } else if (s.kind === 'midpoint') {
      lines.push(`${s.name} = Midpoint(${getName(s.p1)}, ${getName(s.p2)})`);
    } else if (s.kind === 'reflect') {
      lines.push(`${s.name} = Reflect(${getName(s.pointId)}, ${getName(s.targetId)})`);
    } else if (s.kind === 'bisector') {
      lines.push(`AngleBisector(${getName(s.p1)}, ${getName(s.p2)}, ${getName(s.p3)})`);
    } else if (s.kind === 'tangent' && s.branch !== 2) {
      lines.push(`Tangent(${getName(s.pointId)}, ${getName(s.circleId)})`);
    } else if (s.kind === 'intersect') {
      lines.push(`${s.name} = Intersect(${getName(s.obj1)}, ${getName(s.obj2)})`);
    } else if (s.kind === 'angle') {
      lines.push(`Angle(${getName(s.p1)}, ${getName(s.p2)}, ${getName(s.p3)})`);
    }
  }
  return lines;
}
