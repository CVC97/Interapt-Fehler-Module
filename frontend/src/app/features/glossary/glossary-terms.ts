import { Type } from '@angular/core';

import {
    DeviceError, ErrorPropagation, Independence, MeanError, PartialDerivative, RegressionError, RelativeError, StandardDeviation,
    SystematicError,
} from '../glossary_features/glossary-entry';



// One entry per glossary term: the overlay's list and term view, the term routes (/glossary/<slug>) and the
// links in the content (data-glossary="<slug>") all read this list.
export interface GlossaryTerm {
    slug: string;
    title: string;
    definition: string;     // the short text on the list's card
    component: Type<unknown>;
}



// in the list's order (alphabetical by title)
export const GLOSSARY_TERMS: readonly GlossaryTerm[] = [
    {
        slug: 'regression-error',
        title: 'Fehler aus der Regression',
        definition: 'Wie genau Steigung und Achsenabschnitt einer Ausgleichsgeraden bestimmt sind. Setzen Sie die Steigung in eine Formel ein, gehört ihr Fehler dazu.',
        component: RegressionError,
    },
    {
        slug: 'mean-error',
        title: 'Fehler des Mittelwerts',
        definition: 'Wie weit der Mittelwert typischerweise vom wahren Wert abweicht: s/√n. Er gehört zu einem Mittelwert, den Sie in eine Formel einsetzen.',
        component: MeanError,
    },
    {
        slug: 'device-error',
        title: 'Fehler eines Messgeräts',
        definition: 'Wie weit die Anzeige eines Geräts vom wahren Wert abweichen darf. Er gehört zu einem Wert, den Sie nur einmal ablesen.',
        component: DeviceError,
    },
    {
        slug: 'error-propagation',
        title: 'Fehlerfortpflanzungsgesetz',
        definition: 'Der Fehler eines berechneten Ergebnisses: Steigung mal Fehler, für jede Messgröße, quadratisch addiert.',
        component: ErrorPropagation,
    },
    {
        slug: 'partial-derivative',
        title: 'Partielle Ableitung',
        definition: 'Die Ableitung nach einer Größe, während alle anderen fest bleiben. In der Fehlerfortpflanzung ist sie die Steigung, mit der ein Fehler übertragen wird.',
        component: PartialDerivative,
    },
    {
        slug: 'relative-error',
        title: 'Relativer Fehler',
        definition: 'Der Fehler geteilt durch den Wert, meist in Prozent. Er hat keine Einheit und macht die Fehler verschiedener Größen vergleichbar.',
        component: RelativeError,
    },
    {
        slug: 'standard-deviation',
        title: 'Standardabweichung',
        definition: 'Wie weit eine einzelne Messung typischerweise vom Mittelwert abweicht. Sie beschreibt das Messverfahren.',
        component: StandardDeviation,
    },
    {
        slug: 'systematic-error',
        title: 'Systematischer und statistischer Fehler',
        definition: 'Ein systematischer Fehler verschiebt alle Messungen gleich, ein statistischer jede anders. Nur der statistische wird durch Mitteln kleiner.',
        component: SystematicError,
    },
    {
        slug: 'independence',
        title: 'Unabhängige Messgrößen',
        definition: 'Größen, deren Abweichungen nichts miteinander zu tun haben. Nur dann werden ihre Beiträge quadratisch addiert.',
        component: Independence,
    },
];

export function glossaryTerm(slug: string): GlossaryTerm | undefined {
    return GLOSSARY_TERMS.find(t => t.slug === slug);
}
