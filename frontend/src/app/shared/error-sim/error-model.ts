// The unit's mathematics as pure functions: no Angular, no canvas. The pictures, the texts' numbers and the questions'
// references come from the same functions, and error-model.spec.ts tests them against each other: the law against
// numerical derivatives and against drawn samples, the power rule against the law.

/** a function of the measured quantities, in a fixed order */
export type Formula = (...values: number[]) => number;

/** √(a² + b² + …) */
export function quadraticSum(terms: number[]): number {
    return Math.sqrt(terms.reduce((sum, t) => sum + t * t, 0));
}

export function plainSum(terms: number[]): number {
    return terms.reduce((sum, t) => sum + Math.abs(t), 0);
}

/** the partial derivative of f with respect to its i-th quantity (central difference) */
export function partial(f: Formula, values: number[], i: number): number {
    const h = Math.max(Math.abs(values[i]), 1e-3) * 1e-5;
    const at = (v: number) => f(...values.map((x, k) => (k === i ? v : x)));
    return (at(values[i] + h) - at(values[i] - h)) / (2 * h);
}

/** each quantity's contribution |∂f/∂x|·σ_x, in the formula's order */
export function contributions(f: Formula, values: number[], sigmas: number[]): number[] {
    return values.map((_, i) => Math.abs(partial(f, values, i)) * sigmas[i]);
}

/** σ_f by the script's law (I.27) */
export function propagate(f: Formula, values: number[], sigmas: number[]): number {
    return quadraticSum(contributions(f, values, sigmas));
}

/** the relative contributions |a|·σ_x/x of a formula C·xᵃ·yᵇ·… */
export function powerContributions(exponents: number[], relativeErrors: number[]): number[] {
    return exponents.map((a, i) => Math.abs(a) * relativeErrors[i]);
}

/** σ_f/f of a formula C·xᵃ·yᵇ·… */
export function powerRule(exponents: number[], relativeErrors: number[]): number {
    return quadraticSum(powerContributions(exponents, relativeErrors));
}


// ── one quantity: the functions of sim-slope ───────────────────────────────

export type FunctionId = 'square' | 'root' | 'inverse' | 'log';

export interface CurveFunction {
    id: FunctionId;
    label: string;                      // on the button and beside the curve
    f: (x: number) => number;
    slope: (x: number) => number;       // f′
    yMin: number; yMax: number;         // the f axis
    yStep: number;
}

export const FUNCTIONS: readonly CurveFunction[] = [
    { id: 'square',  label: 'x²',   f: x => x * x,         slope: x => 2 * x,               yMin: 0,  yMax: 18,  yStep: 3 },
    { id: 'root',    label: '√x',   f: x => Math.sqrt(x),  slope: x => 0.5 / Math.sqrt(x),  yMin: 0,  yMax: 2.4, yStep: 0.5 },
    { id: 'inverse', label: '1/x',  f: x => 1 / x,         slope: x => -1 / (x * x),        yMin: 0,  yMax: 3,   yStep: 0.5 },
    { id: 'log',     label: 'ln x', f: x => Math.log(x),   slope: x => 1 / x,               yMin: -1, yMax: 2,   yStep: 0.5 },
];

export function curveFunction(id: FunctionId): CurveFunction {
    return FUNCTIONS.find(fn => fn.id === id)!;
}

export interface SlopeResult {
    value: number;      // f(x̄)
    slope: number;      // f′(x̄)
    sigma: number;      // |f′(x̄)|·σ_x: over the tangent, what the law gives
    up: number;         // over the curve itself: how far f reaches above f(x̄) …
    down: number;       // … and below it, for x̄ ± σ_x
}

export function slopeResult(id: FunctionId, x: number, sigma: number): SlopeResult {
    const fn = curveFunction(id);
    const value = fn.f(x), ends = [fn.f(x - sigma), fn.f(x + sigma)];
    return {
        value, slope: fn.slope(x), sigma: Math.abs(fn.slope(x)) * sigma,
        up: Math.max(...ends) - value, down: value - Math.min(...ends),
    };
}


// ── drawn samples: sim-scatter ─────────────────────────────────────────────

/** a seeded generator (mulberry32), uniform in [0, 1): tests and screenshots repeat */
export function seededRng(seed: number): () => number {
    let a = seed >>> 0;
    return () => {
        a = (a + 0x6d2b79f5) >>> 0;
        let t = a;
        t = Math.imul(t ^ (t >>> 15), t | 1);
        t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
        return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
}

/** n pairs of independent, normally distributed deviations in units of σ (Box-Muller) */
export function drawPairs(n: number, seed: number): [number, number][] {
    const rng = seededRng(seed);
    return Array.from({ length: n }, () => {
        const r = Math.sqrt(-2 * Math.log(1 - rng())), phi = 2 * Math.PI * rng();
        return [r * Math.cos(phi), r * Math.sin(phi)];
    });
}

export function mean(values: number[]): number {
    return values.reduce((s, v) => s + v, 0) / values.length;
}

/** the script's s (I.5) */
export function standardDeviation(values: number[]): number {
    const m = mean(values);
    return Math.sqrt(values.reduce((s, v) => s + (v - m) ** 2, 0) / (values.length - 1));
}

/** counts in equal bins over [min, max]; values outside are left out */
export function histogram(values: number[], min: number, max: number, bins: number): number[] {
    const counts = new Array<number>(bins).fill(0);
    for (const v of values) {
        const i = Math.floor((v - min) / (max - min) * bins);
        if (i >= 0 && i < bins) counts[i]++;
    }
    return counts;
}


// ── the texts' examples: every number the pages and questions quote ────────

/** the script's rectangle, cm */
export const RECTANGLE = { x: 20, y: 10, sigmaX: 0.1, sigmaY: 0.1 };
export const area: Formula = (x, y) => x * y;

/** the worked example: g = 4π²ℓ/T², ℓ in m, T in s */
export const PENDULUM = { length: 1.0, sigmaLength: 0.005, period: 2.01, sigmaPeriod: 0.02 };
export const gravity: Formula = (l, t) => 4 * Math.PI ** 2 * l / t ** 2;
export const GRAVITY_EXPONENTS = [1, -2];
