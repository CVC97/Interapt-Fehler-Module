import { Component } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter, Router } from '@angular/router';
import { beforeEach, describe, expect, it } from 'vitest';
import { NavBar } from './nav-bar';
import { SEGMENTS } from './segments';

@Component({ template: '' })
class EmptyPage {}

// inside a parent, as in the app: the host bindings of a fixture's root component aren't refreshed
@Component({ imports: [NavBar], template: '<app-nav-bar></app-nav-bar>' })
class Parent {}

describe('NavBar', () => {
    let fixture: ComponentFixture<Parent>;
    let router: Router;

    const row = (label: string): HTMLButtonElement => {
        const rows = [...fixture.nativeElement.querySelectorAll('.nav-row')] as HTMLButtonElement[];
        const found = rows.find(button => button.textContent!.includes(label));
        if (!found) throw new Error(`no row "${label}"`);
        return found;
    };

    const openAt = async (url: string) => {
        await router.navigateByUrl(url);
        fixture.detectChanges();
        await fixture.whenStable();
        fixture.detectChanges();
    };

    beforeEach(() => {
        localStorage.clear();
        TestBed.configureTestingModule({
            imports: [NavBar],
            providers: [provideRouter([{ path: '**', component: EmptyPage }])],
        });
        router = TestBed.inject(Router);
        fixture = TestBed.createComponent(Parent);
    });

    it('opens every page from the start, without a visit before', async () => {
        await openAt('/learning/f1-sigma');
        for (const seg of SEGMENTS) {
            expect(row(seg.label).disabled).toBe(false);
            expect(row(seg.label).classList).toContain('nav-row--open');
        }
    });

    it('marks the current page and goes to another one', async () => {
        await openAt('/learning/f1-sigma');
        expect(row(SEGMENTS[0].label).getAttribute('aria-current')).toBe('page');
        row(SEGMENTS[3].label).click();
        await fixture.whenStable();
        expect(router.url).toBe('/learning/f4-powers');
    });

    it('is hidden on the start page only', async () => {
        await openAt('/');
        const host = fixture.nativeElement.querySelector('app-nav-bar') as HTMLElement;
        expect(host.classList).toContain('nav-hidden');
        await openAt('/learning/f2-slope');
        expect(host.classList).not.toContain('nav-hidden');
    });
});
