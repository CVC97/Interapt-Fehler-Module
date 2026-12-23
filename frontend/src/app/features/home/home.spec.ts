import { TestBed } from '@angular/core/testing';
import { Home } from './home';
import { SEGMENTS } from '../../shared/nav-bar/segments';

describe('Home', () => {
    it('lists the four pages, each a link to its page with one sentence', async () => {
        await TestBed.configureTestingModule({ imports: [Home] }).compileComponents();
        const fixture = TestBed.createComponent(Home);
        fixture.detectChanges();
        const cards = [...fixture.nativeElement.querySelectorAll('a.path-card')] as HTMLAnchorElement[];
        expect(cards.map(a => a.getAttribute('href'))).toEqual(SEGMENTS.map(s => s.route));
        cards.forEach((a, i) => expect(a.textContent).toContain(SEGMENTS[i].summary));
    });
});
