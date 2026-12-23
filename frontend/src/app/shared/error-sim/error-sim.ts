import { AfterViewInit, Component, ElementRef, Inject, Input, OnInit, PLATFORM_ID, QueryList, ViewChildren, computed, signal } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import {
    FUNCTIONS, FunctionId, RECTANGLE, area, contributions, curveFunction, drawPairs, plainSum, powerContributions, powerRule,
    quadraticSum, slopeResult, standardDeviation,
} from './error-model';
import { COLOR, de, drawBars, drawCurve, drawHistogram, drawPairsView, setupCanvas } from './error-draw';
import { BUDGET_EXPONENTS, DRAWS, SIM_PRESETS, X_MEAN, SimConfig, SimId, SimSlider, SimSliderKey, SimValues, SimView } from './sim-presets';



/** logical size of each view's canvas; views side by side share the row by their width */
const VIEW_SIZE: Record<SimView, [number, number]> = {
    curve: [460, 390], pairs: [360, 360], histogram: [360, 360], bars: [460, 230],
};
const DOTS = 1500;

export interface Readout {
    label: string;          // HTML
    value: string;
    result?: boolean;       // the result's colour chip
}

// The unit's simulation (design_notes.md, section 4): one canvas component for the three presets. Nothing runs on its
// own: every picture follows from the sliders, so there is no clock and no Pause. The mathematics is in error-model.ts.
@Component({
    selector: 'app-error-sim',
    templateUrl: './error-sim.html',
    styleUrl: './error-sim.css',
    host: { ngSkipHydration: 'true' },
})
export class ErrorSim implements OnInit, AfterViewInit {
    @Input({ required: true }) presetId!: SimId;
    @ViewChildren('canvas') canvasRefs!: QueryList<ElementRef<HTMLCanvasElement>>;

    config!: SimConfig;
    readonly values = signal<SimValues>(null!);
    readonly failed = signal(false);
    readonly functions = FUNCTIONS;
    readonly color = COLOR;

    private readonly isBrowser: boolean;
    private readonly pairs = computed(() => drawPairs(DRAWS, this.values().seed));

    constructor(@Inject(PLATFORM_ID) platformId: Object) {
        this.isBrowser = isPlatformBrowser(platformId);
    }

    ngOnInit() {
        this.config = SIM_PRESETS[this.presetId];
        if (!this.config) throw new Error(`Unknown simulation preset: ${this.presetId}`);
        this.values.set({ ...this.config.values });
    }

    ngAfterViewInit() {
        if (this.isBrowser) this.draw();
    }

    // ── numbers ────────────────────────────────────────────────────────────

    private readonly areas = computed(() => {
        const v = this.values();
        return this.pairs().map(([a, b]) => area(RECTANGLE.x + a * v.sigmaX, RECTANGLE.y + b * v.sigmaY));
    });

    private readonly areaParts = computed(() =>
        contributions(area, [RECTANGLE.x, RECTANGLE.y], [this.values().sigmaX, this.values().sigmaY]));

    private budget(v: SimValues): number[] {
        const rel = [v.sigmaX, v.sigmaY];
        return [...powerContributions(BUDGET_EXPONENTS, rel), powerRule(BUDGET_EXPONENTS, rel)];
    }

    /** the numbers under the picture; also the picture's text for screen readers */
    readonly readouts = computed<Readout[]>(() => {
        const v = this.values();
        switch (this.config.id) {
            case 'sim-slope': {
                const r = slopeResult(v.fn, v.x, v.sigmaX);
                return [
                    { label: `Steigung <i>f</i>′(${X_MEAN})`, value: de(r.slope, 2) },
                    { label: 'über die Tangente: σ<sub><i>f</i></sub>', value: `±${de(r.sigma, 2)}`, result: true },
                    { label: 'über die Kurve', value: `+${de(r.up, 2)} / −${de(r.down, 2)}` },
                ];
            }
            case 'sim-scatter':
                return [
                    { label: 'Breite des Histogramms', value: `${de(standardDeviation(this.areas()), 2)} cm²` },
                    { label: 'quadratisch addiert', value: `${de(quadraticSum(this.areaParts()), 2)} cm²`, result: true },
                    { label: 'einfach addiert', value: `${de(plainSum(this.areaParts()), 2)} cm²` },
                ];
            case 'sim-budget':
                return [];      // the values stand at the bars
        }
    });

    viewLabel(view: SimView): string {
        const v = this.values();
        const numbers = this.readouts().map(r => `${r.label.replace(/<[^>]+>/g, '')}: ${r.value}`).join('; ');
        switch (view) {
            case 'curve': return `Kurve ${curveFunction(v.fn).label} mit Tangente bei x = ${de(v.x, 1)} und den Fehlerbereichen auf beiden Achsen. ${numbers}`;
            case 'pairs': return 'Gewürfelte Messpaare aus x und y als Punktwolke';
            case 'histogram': return `Histogramm der berechneten Flächen mit den Breiten beider Summen. ${numbers}`;
            case 'bars': {
                const [l, t, g] = this.budget(v);
                return `Balken: Beitrag der Länge ${de(l, 1)} %, Beitrag der Schwingungsdauer ${de(t, 1)} %, Fehler von g ${de(g, 1)} %`;
            }
        }
    }

    // ── panel ──────────────────────────────────────────────────────────────

    sliderText(s: SimSlider): string {
        return de(this.values()[s.key], s.digits) + (s.unit ? ' ' + s.unit : '');
    }

    onSlider(key: SimSliderKey, event: Event) {
        this.update({ [key]: Number((event.target as HTMLInputElement).value) });
    }

    setFunction(fn: FunctionId) {
        this.update({ fn });
    }

    throwDice() {
        this.update({ seed: this.values().seed + 1 });
    }

    reset() {
        this.update({ ...this.config.values });
    }

    private update(change: Partial<SimValues>) {
        this.values.update(v => ({ ...v, ...change }));
        this.draw();
    }

    // ── drawing ────────────────────────────────────────────────────────────

    size(view: SimView): [number, number] {
        return VIEW_SIZE[view];
    }

    private draw() {
        this.canvasRefs?.forEach((ref, i) => {
            const view = this.config.views[i];
            const [W, H] = VIEW_SIZE[view];
            const ctx = setupCanvas(ref.nativeElement, W, H);
            if (ctx) this.drawView(ctx, view, W, H);
            else this.failed.set(true);
        });
    }

    private drawView(ctx: CanvasRenderingContext2D, view: SimView, W: number, H: number) {
        const v = this.values();
        switch (view) {
            case 'curve':
                drawCurve(ctx, W, H, { fn: curveFunction(v.fn), x: v.x, sigma: v.sigmaX });
                break;
            case 'pairs':
                drawPairsView(ctx, W, H, { pairs: this.pairs(), shown: DOTS, x: RECTANGLE.x, y: RECTANGLE.y, sigmaX: v.sigmaX, sigmaY: v.sigmaY });
                break;
            case 'histogram':
                drawHistogram(ctx, W, H, {
                    values: this.areas(), center: RECTANGLE.x * RECTANGLE.y,
                    quadratic: quadraticSum(this.areaParts()), plain: plainSum(this.areaParts()),
                });
                break;
            case 'bars': {
                const now = this.budget(v), start = this.budget(this.config.values);
                drawBars(ctx, W, H, [
                    { label: '1 · σ_ℓ/ℓ', value: now[0], start: start[0], color: COLOR.x },
                    { label: '2 · σ_T/T', value: now[1], start: start[1], color: COLOR.y },
                    { label: 'σ_g/g', value: now[2], start: start[2], color: COLOR.result },
                ]);
                break;
            }
        }
    }
}
