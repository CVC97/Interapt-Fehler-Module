export interface SegmentDef {
    id: string;
    number: number;     // marker in the nav and on the start page
    label: string;
    route: string;
    summary: string;    // the one sentence on the start page
}


// The unit's four pages, in order: the nav, the start page's list and the marks' page labels all read this list.
// One route per page, no sub-pages. Routes are stored in the database (page_visits): never change them.
export const SEGMENTS: readonly SegmentDef[] = [
    { id: 'f1-sigma', number: 1, label: 'Welches σ setze ich ein?', route: '/learning/f1-sigma',
      summary: 'Mittelwert, Messgerät oder Regression: welcher Fehler zu dem Wert gehört, den Sie einsetzen.' },
    { id: 'f2-slope', number: 2, label: 'Eine Messgröße', route: '/learning/f2-slope',
      summary: 'Warum es auf die Steigung ankommt, und warum das Gesetz nur für kleine Fehler gilt.' },
    { id: 'f3-several', number: 3, label: 'Mehrere Messgrößen', route: '/learning/f3-several',
      summary: 'Das Fehlerfortpflanzungsgesetz, und warum man die Beiträge quadratisch addiert.' },
    { id: 'f4-powers', number: 4, label: 'Potenzen, Beispiel und Fallen', route: '/learning/f4-powers',
      summary: 'Die Regel für Formeln wie 4π²ℓ/T², ein durchgerechnetes Beispiel und alles auf einen Blick.' },
];
