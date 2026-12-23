// Drawing for ErrorSim: one function per view, each given a 2D context in logical pixels. The canvases stay light in
// every design and theme, like the figures (white plate). Colour means quantity, the same on every page, figure and
// slider: x uni-blau-2, y uni-blau-3, the result jura-rot; everything else is graphite. Every coloured bar carries a
// label, so colour is never the only cue.

import { CurveFunction, histogram } from './error-model';

export const COLOR = {
    x: 'rgb(0, 95, 155)',           // --uni-blau-2
    y: 'rgb(0, 145, 200)',          // --uni-blau-3
    result: 'rgb(199, 13, 45)',     // --jura-rot
};
const NAVY = 'rgb(21, 50, 104)';
const GRAPHITE = 'rgb(59, 59, 58)';
const GREY = 'rgb(135, 135, 134)';
const GRID = 'rgb(225, 227, 230)';
const FAMILY = '"Segoe UI", Arial, sans-serif';

export const de = (v: number, digits: number) => v.toFixed(digits).replace('.', ',').replace('-', '−');

/** sizes the canvas for the screen's pixel ratio; drawing then uses logical pixels */
export function setupCanvas(canvas: HTMLCanvasElement, w: number, h: number): CanvasRenderingContext2D | null {
    const ratio = Math.max(2, Math.min(window.devicePixelRatio || 1, 3));
    if (canvas.width !== Math.round(w * ratio)) {
        canvas.width = Math.round(w * ratio);
        canvas.height = Math.round(h * ratio);
    }
    const ctx = canvas.getContext('2d');
    if (!ctx) return null;
    ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
    ctx.fillStyle = 'white';
    ctx.fillRect(0, 0, w, h);
    return ctx;
}

const BAR = '\u0304';       // combining macron

/** text with subscripts: 'σ_x' or 'σ_{ℓ}/ℓ'; measures itself for the alignment. The bar of 'x̄' is drawn as a line,
    because many fonts misplace the combining character. */
function label(ctx: CanvasRenderingContext2D, text: string, x: number, y: number,
    { align = 'left', color = NAVY, size = 14, bold = false }: { align?: 'left' | 'center' | 'right'; color?: string; size?: number; bold?: boolean } = {}) {
    const parts = text.split(/_(?:\{([^}]+)\}|(.))/);      // plain, sub in braces, single sub, plain, …
    const pieces: { s: string; sub: boolean }[] = [];
    parts.forEach((s, i) => { if (s) pieces.push({ s, sub: i % 3 !== 0 }); });
    const font = (sub: boolean) => `${bold ? 600 : 400} ${sub ? Math.round(size * 0.75) : size}px ${FAMILY}`;
    ctx.textBaseline = 'alphabetic';
    ctx.textAlign = 'left';
    const width = (s: string) => ctx.measureText(s.replaceAll(BAR, ''))?.width ?? 0;
    const widths = pieces.map(p => { ctx.font = font(p.sub); return width(p.s); });
    const total = widths.reduce((a, b) => a + b, 0);
    let at = align === 'left' ? x : align === 'center' ? x - total / 2 : x - total;
    ctx.fillStyle = color;
    pieces.forEach((p, i) => {
        ctx.font = font(p.sub);
        const baseline = y + size * 0.35 + (p.sub ? size * 0.25 : 0);
        ctx.fillText(p.s.replaceAll(BAR, ''), at, baseline);
        for (let k = p.s.indexOf(BAR); k > 0; k = p.s.indexOf(BAR, k + 1)) {
            const from = at + width(p.s.slice(0, k - 1)), to = at + width(p.s.slice(0, k));
            ctx.fillRect(from, baseline - size * 0.7, to - from, size * 0.08);
        }
        at += widths[i];
    });
}

function line(ctx: CanvasRenderingContext2D, x1: number, y1: number, x2: number, y2: number, color = GRAPHITE, width = 1, dash: number[] = []) {
    ctx.strokeStyle = color;
    ctx.lineWidth = width;
    ctx.setLineDash(dash);
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.lineTo(x2, y2);
    ctx.stroke();
    ctx.setLineDash([]);
}

/** an interval with end caps; horizontal when y1 = y2 */
function interval(ctx: CanvasRenderingContext2D, x1: number, y1: number, x2: number, y2: number, color: string, width = 3, dash: number[] = []) {
    line(ctx, x1, y1, x2, y2, color, width, dash);
    const [cx, cy] = y1 === y2 ? [0, 5] : [5, 0];
    line(ctx, x1 - cx, y1 - cy, x1 + cx, y1 + cy, color, 2);
    line(ctx, x2 - cx, y2 - cy, x2 + cx, y2 + cy, color, 2);
}


// ── sim-slope: the curve, the tangent and the two intervals ────────────────

export interface CurveView {
    fn: CurveFunction;
    x: number;
    sigma: number;
}

export function drawCurve(ctx: CanvasRenderingContext2D, W: number, H: number, v: CurveView) {
    const { fn, x, sigma } = v;
    const left = 92, right = W - 14, top = 26, bottom = H - 58;
    const xMax = 4.2;
    const X = (a: number) => left + a / xMax * (right - left);
    const Y = (b: number) => bottom - (b - fn.yMin) / (fn.yMax - fn.yMin) * (bottom - top);
    const y0 = fn.f(x), slope = fn.slope(x);
    const tangent = (a: number) => y0 + slope * (a - x);

    // grid and numbers
    for (let a = 0; a <= 4; a++) {
        line(ctx, X(a), top, X(a), bottom, GRID);
        label(ctx, String(a), X(a), bottom + 14, { align: 'center', color: GRAPHITE, size: 12 });
    }
    for (let b = fn.yMin; b <= fn.yMax + 1e-9; b += fn.yStep) {
        line(ctx, left, Y(b), right, Y(b), GRID);
        label(ctx, de(b, fn.yStep % 1 ? 1 : 0), left - 40, Y(b), { align: 'right', color: GRAPHITE, size: 12 });
    }
    line(ctx, left, top, left, bottom, GRAPHITE, 1.2);
    line(ctx, left, bottom, right, bottom, GRAPHITE, 1.2);
    label(ctx, 'x', right, bottom + 14, { align: 'right', color: NAVY });
    label(ctx, `f(x) = ${fn.label}`, left, 12);

    ctx.save();
    ctx.beginPath();
    ctx.rect(left, top, right - left, bottom - top);
    ctx.clip();

    // from the x interval up to the tangent and over to the f axis
    for (const a of [x - sigma, x + sigma]) {
        line(ctx, X(a), bottom, X(a), Y(tangent(a)), COLOR.x, 1.2, [4, 4]);
        line(ctx, X(a), Y(tangent(a)), left, Y(tangent(a)), COLOR.result, 1.2, [4, 4]);
    }

    ctx.strokeStyle = NAVY;
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    let started = false;
    for (let a = 0.05; a <= xMax; a += 0.02) {
        if (started) ctx.lineTo(X(a), Y(fn.f(a)));
        else ctx.moveTo(X(a), Y(fn.f(a)));
        started = true;
    }
    ctx.stroke();
    // the tangent, a little beyond the interval
    const reach = sigma + 0.45;
    line(ctx, X(x - reach), Y(tangent(x - reach)), X(x + reach), Y(tangent(x + reach)), GRAPHITE, 1.5);
    ctx.restore();

    ctx.fillStyle = NAVY;
    ctx.beginPath();
    ctx.arc(X(x), Y(y0), 4.5, 0, 2 * Math.PI);
    ctx.fill();

    // the intervals: x̄ ± σ_x under the x axis, over the tangent (red) and over the curve (grey) beside the f axis
    interval(ctx, X(x - sigma), bottom + 30, X(x + sigma), bottom + 30, COLOR.x, 4);
    label(ctx, 'x̄ ± σ_x', X(x), bottom + 47, { align: 'center' });
    interval(ctx, left - 14, Y(tangent(x - sigma)), left - 14, Y(tangent(x + sigma)), COLOR.result, 4);
    interval(ctx, left - 28, Y(fn.f(x - sigma)), left - 28, Y(fn.f(x + sigma)), GREY, 4);
}


// ── sim-scatter: the drawn pairs and the histogram of their areas ──────────

export interface PairsView {
    pairs: [number, number][];          // deviations in units of σ
    shown: number;                      // how many are drawn as dots
    x: number; y: number; sigmaX: number; sigmaY: number;
}

export function drawPairsView(ctx: CanvasRenderingContext2D, W: number, H: number, v: PairsView) {
    const left = 58, right = W - 14, top = 26, bottom = H - 50, half = 0.6;
    const X = (a: number) => left + (a - v.x + half) / (2 * half) * (right - left);
    const Y = (b: number) => bottom - (b - v.y + half) / (2 * half) * (bottom - top);

    for (const d of [-0.5, 0, 0.5]) {
        line(ctx, X(v.x + d), top, X(v.x + d), bottom, GRID);
        line(ctx, left, Y(v.y + d), right, Y(v.y + d), GRID);
        label(ctx, de(v.x + d, 1), X(v.x + d), bottom + 14, { align: 'center', color: GRAPHITE, size: 12 });
        label(ctx, de(v.y + d, 1), left - 6, Y(v.y + d), { align: 'right', color: GRAPHITE, size: 12 });
    }
    ctx.strokeStyle = GRAPHITE;
    ctx.lineWidth = 1.2;
    ctx.strokeRect(left, top, right - left, bottom - top);
    label(ctx, `${v.shown} der Messpaare`, left, 12);
    label(ctx, 'x / cm', right, bottom + 32, { align: 'right' });
    label(ctx, 'y / cm', left - 6, top + 6, { align: 'right' });

    ctx.save();
    ctx.beginPath();
    ctx.rect(left, top, right - left, bottom - top);
    ctx.clip();
    ctx.fillStyle = 'rgba(59, 59, 58, 0.4)';
    for (let i = 0; i < v.shown; i++) {
        const [a, b] = v.pairs[i];
        ctx.fillRect(X(v.x + a * v.sigmaX) - 1.1, Y(v.y + b * v.sigmaY) - 1.1, 2.2, 2.2);
    }
    ctx.restore();

    // the errors as intervals at the axes
    interval(ctx, X(v.x - v.sigmaX), bottom - 10, X(v.x + v.sigmaX), bottom - 10, COLOR.x, 4);
    label(ctx, '± σ_x', X(v.x + v.sigmaX) + 9, bottom - 12);
    interval(ctx, left + 10, Y(v.y - v.sigmaY), left + 10, Y(v.y + v.sigmaY), COLOR.y, 4);
    label(ctx, '± σ_y', left + 6, Y(v.y + v.sigmaY) - 15);
}

export interface HistogramView {
    values: number[];
    center: number;
    quadratic: number;
    plain: number;
}

export function drawHistogram(ctx: CanvasRenderingContext2D, W: number, H: number, v: HistogramView) {
    const left = 14, right = W - 14, top = 26, bottom = H - 104, half = 12;
    const X = (a: number) => left + (a - v.center + half) / (2 * half) * (right - left);
    const bins = 48;
    const counts = histogram(v.values, v.center - half, v.center + half, bins);
    const peak = Math.max(1, ...counts);
    const w = (right - left) / bins;

    label(ctx, `Flächen aller ${v.values.length.toLocaleString('de-DE').replace('.', '\u202f')} Paare`, left, 12);
    ctx.fillStyle = 'rgba(199, 13, 45, 0.45)';
    counts.forEach((n, i) => {
        const h = n / peak * (bottom - top - 6);
        ctx.fillRect(left + i * w + 0.5, bottom - h, w - 1, h);
    });
    line(ctx, left, bottom, right, bottom, GRAPHITE, 1.2);
    for (const d of [-10, -5, 0, 5, 10]) {
        line(ctx, X(v.center + d), bottom, X(v.center + d), bottom + 5, GRAPHITE);
        label(ctx, String(v.center + d), X(v.center + d), bottom + 14, { align: 'center', color: GRAPHITE, size: 12 });
    }
    label(ctx, 'A / cm²', right, bottom + 30, { align: 'right' });

    // both candidates below the axis, and the edges carried up through the histogram
    for (const [s, y, color, dash, name] of [
        [v.quadratic, bottom + 48, COLOR.result, [], 'quadratisch addiert'],
        [v.plain, bottom + 80, GRAPHITE, [5, 4], 'einfach addiert'],
    ] as [number, number, string, number[], string][]) {
        for (const e of [-s, s]) line(ctx, X(v.center + e), top + 6, X(v.center + e), y, color, 1.2, dash.length ? dash : [2, 3]);
        interval(ctx, X(v.center - s), y, X(v.center + s), y, color, 4, dash);
        label(ctx, name, left, y + 1, { size: 13, color: NAVY });
    }
}


// ── sim-budget: the contributions as bars ──────────────────────────────────

export interface Bar {
    label: string;
    value: number;          // %
    start: number;          // the page's start value, as an outline: what a change brought
    color: string;
}

export function drawBars(ctx: CanvasRenderingContext2D, W: number, H: number, bars: Bar[]) {
    const left = 82, right = W - 58, top = 30, bottom = H - 34, max = 5;
    const X = (p: number) => left + p / max * (right - left);
    const pitch = (bottom - top) / bars.length, height = pitch * 0.55;

    label(ctx, 'Beitrag zum relativen Fehler', left, 12);
    for (let p = 0; p <= max; p++) {
        line(ctx, X(p), top, X(p), bottom, GRID);
        label(ctx, `${p} %`, X(p), bottom + 14, { align: 'center', color: GRAPHITE, size: 12 });
    }
    bars.forEach((b, i) => {
        const y = top + pitch * (i + 0.5);
        ctx.fillStyle = b.color;
        ctx.fillRect(left, y - height / 2, X(b.value) - left, height);
        ctx.strokeStyle = GRAPHITE;
        ctx.lineWidth = 1.2;
        ctx.setLineDash([4, 3]);
        ctx.strokeRect(left, y - height / 2, X(b.start) - left, height);
        ctx.setLineDash([]);
        label(ctx, b.label, left - 8, y, { align: 'right', size: 15 });
        label(ctx, `${de(b.value, 1)} %`, X(Math.max(b.value, b.start)) + 8, y, { bold: true });
    });
    line(ctx, left, top, left, bottom, GRAPHITE, 1.2);
    // the result is set apart from its contributions
    line(ctx, 8, top + pitch * (bars.length - 1), right, top + pitch * (bars.length - 1), GREY);
}
