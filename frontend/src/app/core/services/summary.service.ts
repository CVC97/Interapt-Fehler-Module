import { Injectable } from '@angular/core';
import { Mark, Marks } from './marks';
import { SEGMENTS } from '../../shared/nav-bar/segments';



// the student's marks of one page, in the order of the text
export interface SummaryMarkGroup {
    label: string;
    marks: Mark[];
}



// Only what the marks overlay needs: this unit has no Abschluss, so no summary and no report (the modules' version of
// this service collects those too).
@Injectable({
    providedIn: 'root'
})
export class SummaryService {
    constructor(private marksService: Marks) {}


    // '[2] Eine Messgröße'
    pageLabel(route: string): string {
        const seg = SEGMENTS.find(s => s.route === route);
        return seg ? `[${seg.number}] ${seg.label}` : route;
    }


    // The marks by page, in the unit's order, and on a page in the order of the text.
    markGroups(marks: Mark[] = this.marksService.list()): SummaryMarkGroup[] {
        const order = (m: Mark) => {
            const i = SEGMENTS.findIndex(s => s.route === m.route);
            return i < 0 ? SEGMENTS.length : i;
        };
        const sorted = [...marks].sort((a, b) =>
            order(a) - order(b) || a.route.localeCompare(b.route) || a.anchor.pos - b.anchor.pos);
        const groups: SummaryMarkGroup[] = [];
        for (const mark of sorted) {
            const label = this.pageLabel(mark.route);
            const last = groups[groups.length - 1];
            if (last?.label === label) last.marks.push(mark);
            else groups.push({ label, marks: [mark] });
        }
        return groups;
    }
}
