import { describe, expect, it } from 'vitest';
import {
    FUNCTIONS, GRAVITY_EXPONENTS, PENDULUM, RECTANGLE, area, contributions, drawPairs, gravity, histogram, mean, partial,
    plainSum, powerContributions, powerRule, propagate, quadraticSum, slopeResult, standardDeviation,
} from './error-model';

const N = 10000;
/** the width of f over drawn values: what the law should predict */
const drawnWidth = (f: (x: number, y: number) => number, x: number, sx: number, y: number, sy: number, seed = 1) =>
    standardDeviation(drawPairs(N, seed).map(([u, v]) => f(x + u * sx, y + v * sy)));

describe('one quantity', () => {
    it.each(FUNCTIONS)('$id: the slope is the derivative', fn => {
        for (const x of [0.6, 1, 2.3, 3.5]) expect(fn.slope(x)).toBeCloseTo(partial(fn.f, [x], 0), 6);
    });

    it.each(FUNCTIONS)('$id: curve and tangent agree for a small σ_x and part for a large one', fn => {
        const small = slopeResult(fn.id, 1, 0.01), large = slopeResult(fn.id, 1, 0.5);
        expect(small.up / small.sigma).toBeCloseTo(1, 1);
        expect(small.down / small.sigma).toBeCloseTo(1, 1);
        expect(Math.abs(large.up - large.down) / large.sigma).toBeGreaterThan(0.1);
    });

    it.each(FUNCTIONS)('$id: the f axis holds the whole panel range', fn => {
        for (const x of [1, 3.5]) {
            for (const s of [-0.5, 0.5]) {
                expect(fn.f(x + s)).toBeGreaterThanOrEqual(fn.yMin);
                expect(fn.f(x + s)).toBeLessThanOrEqual(fn.yMax);
            }
        }
    });

    it('gives the numbers of page 2', () => {
        expect(slopeResult('square', 1, 0.1).sigma).toBeCloseTo(0.2, 10);
        expect(slopeResult('square', 3, 0.1).sigma).toBeCloseTo(0.6, 10);
        expect(slopeResult('log', 2.5, 0.05).sigma).toBeCloseTo(0.05 / 2.5, 10);
    });
});

describe('the law (I.27)', () => {
    it('gives the script\'s special cases, sum and product', () => {
        expect(propagate((x, y) => x + y, [3, 5], [0.3, 0.4])).toBeCloseTo(0.5, 8);
        expect(propagate((x, y) => x - y, [10, 3], [0.1, 0.1])).toBeCloseTo(Math.SQRT2 * 0.1, 8);
        expect(propagate(area, [20, 10], [0.1, 0.1]) / 200).toBeCloseTo(quadraticSum([0.005, 0.01]), 8);
    });

    it('agrees with the width of drawn samples, within 2 %', () => {
        const cases: [(x: number, y: number) => number, number, number, number, number][] = [
            [area, 20, 0.1, 10, 0.1], [gravity as (x: number, y: number) => number, 1, 0.005, 2.01, 0.02],
            [(x, y) => x - y, 10, 0.1, 3, 0.1], [(x, y) => x / (x - y), 10, 0.1, 3, 0.1],
        ];
        for (const [f, x, sx, y, sy] of cases) {
            const law = propagate(f as never, [x, y], [sx, sy]);
            expect(drawnWidth(f, x, sx, y, sy) / law).toBeGreaterThan(0.98);
            expect(drawnWidth(f, x, sx, y, sy) / law).toBeLessThan(1.02);
        }
    });

    it('holds for the power rule, whatever the exponents\' signs', () => {
        for (const [a, b] of [[1, 1], [1, -2], [-4, 2], [0.5, 3]]) {
            const f = (x: number, y: number) => 7 * x ** a * y ** b;
            const law = propagate(f as never, [2, 3], [0.02, 0.05]) / f(2, 3);
            expect(powerRule([a, b], [0.02 / 2, 0.05 / 3])).toBeCloseTo(law, 7);
        }
    });
});

describe('the pages\' numbers', () => {
    it('page 3: the rectangle\'s contributions, 3.0 cm² plain and 2.24 cm² quadratic', () => {
        const { x, y, sigmaX, sigmaY } = RECTANGLE;
        const c = contributions(area, [x, y], [sigmaX, sigmaY]);
        expect(c[0]).toBeCloseTo(1, 6);
        expect(c[1]).toBeCloseTo(2, 6);
        expect(plainSum(c)).toBeCloseTo(3, 6);
        expect(quadraticSum(c)).toBeCloseTo(2.236, 3);
    });

    it('page 3: the histogram tells the two sums apart for every throw', () => {
        const { x, y, sigmaX, sigmaY } = RECTANGLE;
        for (let seed = 1; seed <= 20; seed++) {
            const width = drawnWidth(area as never, x, sigmaX, y, sigmaY, seed);
            expect(Math.abs(width / 2.236 - 1)).toBeLessThan(0.03);
        }
    });

    it('page 3: about one pair in 40 has both values too high by more than their error', () => {
        const pairs = drawPairs(200000, 3);
        expect(pairs.filter(([u, v]) => u > 1 && v > 1).length / pairs.length).toBeCloseTo(1 / 40, 2);
    });

    it('page 4: g = 9.8 ± 0.2 m/s², from 0.5 % and 2.0 %', () => {
        const { length, sigmaLength, period, sigmaPeriod } = PENDULUM;
        const rel = [sigmaLength / length, sigmaPeriod / period];
        const c = powerContributions(GRAVITY_EXPONENTS, rel);
        expect(100 * c[0]).toBeCloseTo(0.5, 2);
        expect(100 * c[1]).toBeCloseTo(2.0, 1);
        expect(100 * powerRule(GRAVITY_EXPONENTS, rel)).toBeCloseTo(2.05, 2);
        expect(gravity(length, period)).toBeCloseTo(9.77, 2);
        expect(propagate(gravity, [length, period], [sigmaLength, sigmaPeriod])).toBeCloseTo(0.2, 2);
        // which error is worth halving
        expect(100 * powerRule(GRAVITY_EXPONENTS, [rel[0] / 2, rel[1]])).toBeCloseTo(2.0, 1);
        expect(100 * powerRule(GRAVITY_EXPONENTS, [rel[0], rel[1] / 2])).toBeCloseTo(1.11, 1);
    });

    it('page 4: x/(x − y) needs the full law', () => {
        expect(propagate((x, y) => x / (x - y), [10, 3], [0.1, 0.1])).toBeCloseTo(0.0213, 4);
        const wrong = 10 / 7 * quadraticSum([0.1 / 10, Math.SQRT2 * 0.1 / 7]);
        expect(wrong).toBeCloseTo(0.0322, 4);
    });

    it('page 4: a shared error stays in the mean of five results', () => {
        const pairs = drawPairs(60000, 5);
        // 1 % independent per result, 2 % shared by the five
        const means: number[] = [];
        for (let i = 0; i + 5 <= pairs.length; i += 5) {
            const shared = 0.02 * pairs[i][1];
            means.push(mean(pairs.slice(i, i + 5).map(([u]) => 1 + 0.01 * u + shared)));
        }
        expect(100 * quadraticSum([0.01 / Math.sqrt(5), 0.02])).toBeCloseTo(2.05, 2);
        expect(standardDeviation(means) / 0.0205).toBeCloseTo(1, 1);
    });
});

describe('drawing samples', () => {
    it('repeats for the same seed and differs for another', () => {
        expect(drawPairs(5, 7)).toEqual(drawPairs(5, 7));
        expect(drawPairs(5, 7)).not.toEqual(drawPairs(5, 8));
    });

    it('gives independent deviations with mean 0 and width 1', () => {
        const pairs = drawPairs(50000, 2);
        const u = pairs.map(p => p[0]), v = pairs.map(p => p[1]);
        expect(mean(u)).toBeCloseTo(0, 1);
        expect(standardDeviation(u)).toBeCloseTo(1, 1);
        expect(standardDeviation(v)).toBeCloseTo(1, 1);
        expect(Math.abs(mean(pairs.map(([a, b]) => a * b)))).toBeLessThan(0.02);
    });

    it('counts every value inside the range once', () => {
        expect(histogram([0, 0.5, 1.5, 1.99, 2, -1], 0, 2, 2)).toEqual([2, 2]);
    });
});
