import { Routes } from '@angular/router';

import { Home } from './features/home/home';
import { GLOSSARY_TERMS } from './features/glossary/glossary-terms';
import { F1Sigma } from './features/learning_features/f1-sigma/f1-sigma';
import { F2Slope } from './features/learning_features/f2-slope/f2-slope';
import { F3Several } from './features/learning_features/f3-several/f3-several';
import { F4Powers } from './features/learning_features/f4-powers/f4-powers';



export const routes: Routes = [
    { path: '', component: Home, title: 'Fehlerfortpflanzung' },

    // glossary terms, for direct links; students open them in the overlay (shared/glossary-overlay)
    ...GLOSSARY_TERMS.map(t => ({ path: 'glossary/' + t.slug, component: t.component, title: t.title })),

    { path: 'learning/f1-sigma',    component: F1Sigma,   title: 'Welches σ setze ich ein?' },
    { path: 'learning/f2-slope',    component: F2Slope,   title: 'Eine Messgröße' },
    { path: 'learning/f3-several',  component: F3Several, title: 'Mehrere Messgrößen' },
    { path: 'learning/f4-powers',   component: F4Powers,  title: 'Potenzen, Beispiel und Fallen' },
];
