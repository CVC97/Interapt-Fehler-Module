import { ComponentFixture, TestBed } from '@angular/core/testing';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { ErrorSim } from './error-sim';
import { SIM_PRESETS, SimId } from './sim-presets';
import { stubCanvasContext } from '../../../testing/canvas-stub';

describe('ErrorSim', () => {
    let fixture: ComponentFixture<ErrorSim>;

    const create = (id: SimId) => {
        fixture = TestBed.createComponent(ErrorSim);
        fixture.componentRef.setInput('presetId', id);
        fixture.detectChanges();
        return fixture.componentInstance;
    };
    const slide = (index: number, value: number) => {
        const input = fixture.nativeElement.querySelectorAll('input[type=range]')[index] as HTMLInputElement;
        input.value = String(value);
        input.dispatchEvent(new Event('input'));
        fixture.detectChanges();
    };
    const button = (label: string) => {
        const found = ([...fixture.nativeElement.querySelectorAll('button')] as HTMLButtonElement[]).find(b => b.textContent!.trim() === label)!;
        found.click();
        fixture.detectChanges();
    };
    const numbers = () => ([...fixture.nativeElement.querySelectorAll('dd')] as HTMLElement[]).map(d => d.textContent!.trim());
    const pictureText = () => fixture.nativeElement.querySelector('canvas:last-of-type').getAttribute('aria-label') as string;

    beforeEach(() => stubCanvasContext());
    afterEach(() => {
        fixture?.destroy();
        vi.restoreAllMocks();
    });

    it.each(Object.values(SIM_PRESETS))('$id has at most three controls and starts inside its sliders', p => {
        expect(p.sliders.length + (p.functions ? 1 : 0) + (p.dice ? 1 : 0)).toBeLessThanOrEqual(3);
        for (const s of p.sliders) {
            expect(p.values[s.key]).toBeGreaterThanOrEqual(s.min);
            expect(p.values[s.key]).toBeLessThanOrEqual(s.max);
        }
        create(p.id);
        expect(fixture.nativeElement.querySelectorAll('canvas')).toHaveLength(p.views.length);
    });

    it('sim-slope: the same σ_x gives three times the σ_f at x = 3', () => {
        create('sim-slope');
        slide(1, 0.1);
        expect(numbers()[1]).toBe('±0,20');
        slide(0, 3);
        expect(numbers()[1]).toBe('±0,60');
        button('1/x');
        expect(numbers()[0]).toBe('−0,11');
    });

    it('sim-scatter: the histogram\'s width matches the quadratic sum, not the plain one, for every throw', () => {
        create('sim-scatter');
        expect(numbers().slice(1)).toEqual(['2,24 cm²', '3,00 cm²']);
        const seen = new Set<string>();
        for (let i = 0; i < 4; i++) {
            const width = parseFloat(numbers()[0].replace(',', '.'));
            expect(Math.abs(width - 2.24)).toBeLessThan(0.07);
            seen.add(numbers()[0]);
            button('Neu würfeln');
        }
        expect(seen.size).toBeGreaterThan(1);
    });

    it('sim-budget: halving the larger contribution helps, halving the smaller doesn\'t; Zurücksetzen goes back', () => {
        create('sim-budget');
        expect(pictureText()).toContain('Fehler von g 2,1 %');
        slide(0, 0.25);
        expect(pictureText()).toContain('Fehler von g 2,0 %');
        button('Zurücksetzen');
        slide(1, 0.5);
        expect(pictureText()).toContain('Fehler von g 1,1 %');
    });

    it('says so when the canvas can\'t be drawn', () => {
        vi.spyOn(HTMLCanvasElement.prototype, 'getContext').mockReturnValue(null);
        expect(create('sim-slope').failed()).toBe(true);
    });
});
