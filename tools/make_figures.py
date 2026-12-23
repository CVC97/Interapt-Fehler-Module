"""Generate the unit's figure (opaque white background, so it reads the same in dark mode).
Colour means quantity, as in the simulations (frontend/src/app/shared/error-sim/error-draw.ts): the measured quantity x is
uni-blau-2, the result jura-rot; everything else is graphite.
Usage: python3 tools/make_figures.py frontend/src/assets/images"""
import os
import statistics
import sys

OUT = sys.argv[1]
NAVY = 'rgb(21,50,104)'
X = 'rgb(0,95,155)'             # --uni-blau-2
GRAPH = 'rgb(59,59,58)'
GREY = 'rgb(135,135,134)'
FONT = 'font-family="Helvetica, Arial, sans-serif"'

# ten measurements of one time, invented; s = 0.060 s as in the page's first question
VALUES = [2.41, 2.55, 2.47, 2.50, 2.38, 2.44, 2.52, 2.57, 2.46, 2.50]


def line(x1, y1, x2, y2, col=GRAPH, w=2, dash=''):
    d = f' stroke-dasharray="{dash}"' if dash else ''
    return f'<line x1="{x1:.1f}" y1="{y1:.1f}" x2="{x2:.1f}" y2="{y2:.1f}" stroke="{col}" stroke-width="{w}"{d}/>'


def text(x, y, s, col=NAVY, size=18, anchor='start'):
    return f'<text x="{x:.1f}" y="{y:.1f}" fill="{col}" font-size="{size}" text-anchor="{anchor}" {FONT}>{s}</text>'


def interval(x1, x2, y, col, w):
    return line(x1, y, x2, y, col, w) + line(x1, y - 7, x1, y + 7, col, 2.5) + line(x2, y - 7, x2, y + 7, col, 2.5)


def mean_error():
    w, h, left, right, axis = 720, 310, 40, 640, 130
    lo, hi = 2.34, 2.62
    px = lambda v: left + (v - lo) / (hi - lo) * (right - left)
    m, s = statistics.mean(VALUES), statistics.stdev(VALUES)
    sm = s / len(VALUES) ** 0.5
    out = [line(left, axis, right, axis, GRAPH, 1.8)]
    for i in range(35, 63, 5):
        v = 2 + i / 100
        out += [line(px(v), axis, px(v), axis + 7, GRAPH, 1.5), text(px(v), axis + 26, f'{v:.2f}'.replace('.', ','), GRAPH, 15, 'middle')]
    out.append(text(right, axis + 48, '<tspan font-style="italic">t</tspan> / s', NAVY, 16, 'end'))
    # the mean, through both intervals
    out.append(line(px(m), 58, px(m), 285, X, 2.2, '6 4'))
    out.append(text(px(m), 46, 'Mittelwert', NAVY, 17, 'middle'))
    # the measurements; equal values are stacked
    seen = {}
    for v in VALUES:
        n = seen.get(v, 0)
        seen[v] = n + 1
        out.append(f'<circle cx="{px(v):.1f}" cy="{axis - 11 - 16 * n:.1f}" r="7" fill="{X}" stroke="white" stroke-width="1.5"/>')
    # the two widths
    out.append(interval(px(m - s), px(m + s), 215, GREY, 5))
    out.append(text(px(m + s) + 16, 221, '± <tspan font-style="italic">s</tspan>: einzelne Messung'))
    out.append(interval(px(m - sm), px(m + sm), 265, X, 6))
    out.append(text(px(m + sm) + 16, 271, '± <tspan font-style="italic">s</tspan>/√10: der Mittelwert'))
    print(f'mean {m:.4f}, s {s:.4f}, s/sqrt(10) {sm:.4f}')
    body = '\n'.join(out)
    return (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {w} {h}" width="{w}" height="{h}">\n'
            f'<rect width="{w}" height="{h}" fill="white"/>\n{body}\n</svg>\n')


path = os.path.join(OUT, 'f1_sigma', 'mittelwert.svg')
os.makedirs(os.path.dirname(path), exist_ok=True)
with open(path, 'w') as f:
    f.write(mean_error())
print('wrote', path)
