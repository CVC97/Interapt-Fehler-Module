import { TestBed } from '@angular/core/testing';
import { afterEach, describe, expect, it } from 'vitest';
import { VisitedPages } from './visited-pages';

describe('VisitedPages', () => {
    afterEach(() => localStorage.clear());

    it('keys sub-pages by path and page, page 1 also without the parameter', () => {
        expect(VisitedPages.keyOf('/learning/f2-slope?page=2')).toBe('/learning/f2-slope|2');
        expect(VisitedPages.keyOf('/learning/f2-slope')).toBe('/learning/f2-slope|1');
        expect(VisitedPages.keyOf('/?session_id=abc')).toBe('/|1');
    });

    it('remembers visited pages, also from the saved progress, for the next app start', () => {
        TestBed.inject(VisitedPages).add(['/learning/f1-sigma?page=3', '/learning/f4-powers']);
        expect(TestBed.inject(VisitedPages).has('/learning/f1-sigma', '3')).toBe(true);
        expect(TestBed.inject(VisitedPages).has('/learning/f1-sigma', '2')).toBe(false);

        TestBed.resetTestingModule();                       // a new app instance, same browser and user
        expect(TestBed.inject(VisitedPages).has('/learning/f4-powers')).toBe(true);
    });
});
