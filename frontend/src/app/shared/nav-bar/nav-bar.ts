import { Component, OnInit, OnDestroy, HostBinding, HostListener, signal } from '@angular/core';
import { Router, NavigationEnd } from '@angular/router';
import { Subscription } from 'rxjs';
import { filter } from 'rxjs/operators';
import { NavDrawerService } from '../../core/services/nav-drawer';
import { SEGMENTS, SegmentDef } from './segments';
import { SideDock } from '../side-dock/side-dock';


// The unit's four pages. Unlike in the modules every page is open from the start: students come back for one formula.
@Component({
    selector: 'app-nav-bar',
    standalone: true,
    imports: [SideDock],
    templateUrl: './nav-bar.html',
    styleUrl: './nav-bar.css'
})
export class NavBar implements OnInit, OnDestroy {
    readonly activeSegment = signal<string | null>(null);

    readonly segments = SEGMENTS;

    private routerSub: Subscription | null = null;

    constructor(
        public router: Router,
        public drawer: NavDrawerService
    ) {}

    ngOnInit() {
        this.activeSegment.set(this.segmentFromUrl(this.router.url));

        this.routerSub = this.router.events
            .pipe(filter((e): e is NavigationEnd => e instanceof NavigationEnd))
            .subscribe(e => {
                this.activeSegment.set(this.segmentFromUrl(e.urlAfterRedirects));
                this.drawer.close();
            });
    }

    @HostListener('document:keydown.escape')
    onEscape() {
        this.drawer.close();
    }

    ngOnDestroy() {
        this.routerSub?.unsubscribe();
    }

    segmentFromUrl(url: string): string | null {
        const path = url.split('?')[0];
        if (path === '/' || path === '') return 'home';
        return SEGMENTS.find(seg => seg.route === path)?.id ?? null;
    }

    open(seg: SegmentDef) {
        this.router.navigate([seg.route]);
    }

    goHome() {
        this.router.navigate(['/']);
    }

    @HostBinding('style.visibility')
    get hostVisibility(): string {
        return this.activeSegment() === 'home' ? 'hidden' : '';
    }

    // the page grid drops the nav's column for this (styles.css)
    @HostBinding('class.nav-hidden')
    get isHidden(): boolean {
        return this.activeSegment() === 'home';
    }
}
