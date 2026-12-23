// One entry per simulation: its page, target, views, start values and sliders. The rules of the modules' simulations
// hold (at most three controls, no helper switches), except the gate: every page of this unit is open from the start.
import { FunctionId, GRAVITY_EXPONENTS, RECTANGLE } from './error-model';

export type SimId = 'sim-slope' | 'sim-scatter' | 'sim-budget';
export type SimView = 'curve' | 'pairs' | 'histogram' | 'bars';
/** x and y are the first and second quantity (ℓ and T in sim-budget); each keeps its colour everywhere */
export type SimSliderKey = 'x' | 'sigmaX' | 'sigmaY';

export interface SimSlider {
    key: SimSliderKey;
    label: string;                  // HTML
    aria: string;
    min: number; max: number; step: number;
    digits: number;
    unit: string;
    quantity: 'x' | 'y';
}

export interface SimValues {
    x: number;
    sigmaX: number;
    sigmaY: number;
    fn: FunctionId;
    seed: number;
}

export interface SimConfig {
    id: SimId;
    page: string;
    learningTarget: string;
    views: SimView[];
    values: SimValues;
    sliders: SimSlider[];
    functions?: boolean;            // offers the choice of f(x)
    dice?: boolean;                 // offers „Neu würfeln“
}

/** pairs drawn by sim-scatter: the histogram's width is then within about 1 % of the law (error-model.spec.ts) */
export const DRAWS = 10000;
export const BUDGET_EXPONENTS = GRAVITY_EXPONENTS;

/** x with a bar, as HTML: drawn by CSS (error-sim.css), because many fonts misplace the combining character U+0304 */
export const X_MEAN = '<i class="esim-mean">x</i>';

const BASE: SimValues = { x: 1, sigmaX: 0.1, sigmaY: 0.1, fn: 'square', seed: 1 };

export const SIM_PRESETS: Record<SimId, SimConfig> = {
    'sim-slope': {
        id: 'sim-slope',
        page: '/learning/f2-slope',
        learningTarget: 'σ_f = |f′(x̄)|·σ_x: die Steigung streckt oder staucht den Fehler; für große σ_x weicht die Kurve von der Tangente ab.',
        views: ['curve'],
        values: { ...BASE, x: 1, sigmaX: 0.3 },
        sliders: [
            { key: 'x', label: X_MEAN, aria: 'Messwert x', min: 1, max: 3.5, step: 0.1, digits: 1, unit: '', quantity: 'x' },
            { key: 'sigmaX', label: 'σ<sub><i>x</i></sub>', aria: 'Fehler von x', min: 0.05, max: 0.5, step: 0.05, digits: 2, unit: '', quantity: 'x' },
        ],
        functions: true,
    },
    'sim-scatter': {
        id: 'sim-scatter',
        page: '/learning/f3-several',
        learningTarget: 'Die Beiträge zweier unabhängiger Größen addieren sich quadratisch, nicht einfach.',
        views: ['pairs', 'histogram'],
        values: { ...BASE, sigmaX: RECTANGLE.sigmaX, sigmaY: RECTANGLE.sigmaY },
        sliders: [
            { key: 'sigmaX', label: 'σ<sub><i>x</i></sub>', aria: 'Fehler von x', min: 0, max: 0.2, step: 0.01, digits: 2, unit: 'cm', quantity: 'x' },
            { key: 'sigmaY', label: 'σ<sub><i>y</i></sub>', aria: 'Fehler von y', min: 0, max: 0.2, step: 0.01, digits: 2, unit: 'cm', quantity: 'y' },
        ],
        dice: true,
    },
    'sim-budget': {
        id: 'sim-budget',
        page: '/learning/f4-powers',
        learningTarget: 'Der größte Beitrag bestimmt den Fehler: Nur ihn zu verkleinern lohnt sich.',
        views: ['bars'],
        values: { ...BASE, sigmaX: 0.5, sigmaY: 1 },
        sliders: [
            { key: 'sigmaX', label: 'σ<sub>ℓ</sub>/ℓ', aria: 'Relativer Fehler der Länge', min: 0, max: 2, step: 0.05, digits: 2, unit: '%', quantity: 'x' },
            { key: 'sigmaY', label: 'σ<sub><i>T</i></sub>/<i>T</i>', aria: 'Relativer Fehler der Schwingungsdauer', min: 0, max: 2, step: 0.05, digits: 2, unit: '%', quantity: 'y' },
        ],
    },
};
