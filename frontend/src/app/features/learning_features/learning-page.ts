import { AfterViewInit, Directive, HostListener, OnDestroy, OnInit, PLATFORM_ID, inject } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { Router } from '@angular/router';
import { DomSanitizer, SafeHtml } from '@angular/platform-browser';
import { ResultsTracking } from '../../core/services/results-tracking';
import { GlossaryOverlay } from '../../shared/glossary-overlay/glossary-overlay.service';
import { AnyQuestion } from '../../shared/evaluation/question.types';

declare global {
    interface Window { MathJax: any; }
}

export interface PageLink {
    route: string;
    label: string;          // the button's text: "Weiter: …" / "Zurück"
}



// What every page of this unit does, written once: the content strings as trusted HTML, MathJax, glossary and route
// links in the text, question tracking, the way back and on. From the diffusion module's LearningPage, without what
// this unit doesn't have: sub-pages (?page=N), gates and the effort pop-up.
@Directive()
export abstract class LearningPage implements OnInit, AfterViewInit, OnDestroy {
    abstract readonly moduleId: string;             // results-tracking module, '<route>-module'
    abstract readonly back: PageLink;
    abstract readonly forward: PageLink;
    protected abstract readonly content: Record<string, string>;
    abstract readonly q: Record<string, AnyQuestion>;     // the page's questions, question1 … questionN

    html: Record<string, SafeHtml> = {};

    protected readonly router = inject(Router);
    protected readonly tracking = inject(ResultsTracking);
    private readonly sanitizer = inject(DomSanitizer);
    private readonly glossaryOverlay = inject(GlossaryOverlay);
    private readonly isBrowser = isPlatformBrowser(inject(PLATFORM_ID));

    private mathJaxTimeout: ReturnType<typeof setTimeout> | null = null;

    ngOnInit() {
        this.tracking.startModule(this.moduleId);
        for (const [key, s] of Object.entries(this.content)) this.html[key] = this.sanitizer.bypassSecurityTrustHtml(s);
    }

    ngAfterViewInit() {
        this.renderMath();
    }

    ngOnDestroy() {
        if (this.mathJaxTimeout !== null) clearTimeout(this.mathJaxTimeout);
        this.tracking.endModule();
    }

    @HostListener('click', ['$event'])
    onLink(event: MouseEvent) {
        const target = event.target as HTMLElement | null;
        const routeLink = target?.closest('a[data-route]') as HTMLAnchorElement | null;
        if (routeLink) {
            event.preventDefault();
            this.go({ route: routeLink.getAttribute('data-route')!, label: '' });
            return;
        }
        const link = target?.closest('a[data-glossary]') as HTMLAnchorElement | null;
        if (link) this.glossaryOverlay.open(link.getAttribute('data-glossary')!);
    }

    renderMath() {
        if (!this.isBrowser) return;
        if (this.mathJaxTimeout !== null) clearTimeout(this.mathJaxTimeout);
        this.mathJaxTimeout = setTimeout(() => {
            this.mathJaxTimeout = null;
            if (window.MathJax?.typesetPromise) window.MathJax.typesetPromise();
        }, 100);
    }

    go(link: PageLink) {
        if (this.isBrowser) window.scrollTo({ top: 0, behavior: 'smooth' });
        this.router.navigate([link.route]);
    }
}
