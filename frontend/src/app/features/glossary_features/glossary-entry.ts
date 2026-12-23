import { Component, Directive, Inject, PLATFORM_ID } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { DomSanitizer, SafeHtml } from '@angular/platform-browser';
import { GlossaryBase } from './glossary-base';

// The unit's glossary entries. The modules have one folder with four files per term; these six are short and all alike,
// so they share one template, and an entry is only its two texts.
@Directive()
abstract class GlossaryEntry extends GlossaryBase {
    protected abstract readonly title: string;
    protected abstract readonly lead: string;
    protected abstract readonly body: string;
    leadHtml!: SafeHtml;
    bodyHtml!: SafeHtml;

    constructor(
        private sanitizer: DomSanitizer,
        @Inject(PLATFORM_ID) platformId: Object,
        route: ActivatedRoute
    ) {
        super(platformId, route);
    }

    initContent() {
        this.leadHtml = this.sanitizer.bypassSecurityTrustHtml(this.lead);
        this.bodyHtml = this.sanitizer.bypassSecurityTrustHtml(this.body);
    }
}

const TEMPLATE = `
<div class="container">
    <div class="card">
        <div class="glossary-lamp">
            <h1 class="glossary-lamp-title">{{ title }}</h1>
            <p class="glossary-lamp-text" [innerHTML]="leadHtml"></p>
        </div>
        <div class="glossary-write">
            <div class="glossary-text" [innerHTML]="bodyHtml"></div>
        </div>
    </div>
</div>`;


@Component({ selector: 'app-mean-error', template: TEMPLATE })
export class MeanError extends GlossaryEntry {
    protected readonly title = 'Fehler des Mittelwerts';
    protected readonly lead = `$\\sigma_{\\bar x} = s/\\sqrt{n}$ (Gl. I.6)`;
    protected readonly body = `
Er sagt, wie weit der Mittelwert aus $n$ Messungen typischerweise vom wahren Wert abweicht. Mit der Zahl der Messungen wird
er kleiner, aber langsam: Für den halben Fehler braucht es viermal so viele Messungen. Das gilt nur für den statistischen
Anteil; ein systematischer Fehler bleibt.`;
}

@Component({ selector: 'app-partial-derivative', template: TEMPLATE })
export class PartialDerivative extends GlossaryEntry {
    protected readonly title = 'Partielle Ableitung';
    protected readonly lead = `$\\frac{\\partial f}{\\partial x}$: nach $x$ ableiten, alles andere wie eine Konstante behandeln.`;
    protected readonly body = `
Sie gibt an, wie schnell sich $f$ ändert, wenn sich nur $x$ ändert. Für $f = x^2 y$ ist
$$\\frac{\\partial f}{\\partial x} = 2xy \\qquad\\text{und}\\qquad \\frac{\\partial f}{\\partial y} = x^2.$$
In der Fehlerfortpflanzung wird sie an der Stelle der Bestwerte $\\bar x$, $\\bar y$ berechnet.`;
}

@Component({ selector: 'app-relative-error', template: TEMPLATE })
export class RelativeError extends GlossaryEntry {
    protected readonly title = 'Relativer Fehler';
    protected readonly lead = `$\\sigma_x/\\bar x$: der Fehler im Verhältnis zum Wert, meist in Prozent.`;
    protected readonly body = `
Eine Länge von $(20{,}0 \\pm 0{,}1)\\,\\text{cm}$ hat den absoluten Fehler $0{,}1\\,\\text{cm}$ und den relativen Fehler
$0{,}1/20{,}0 = 0{,}5\\,\\%$. Der relative Fehler hat keine Einheit. Deshalb lassen sich mit ihm die Fehler verschiedener
Größen vergleichen, etwa einer Länge und einer Zeit.`;
}

@Component({ selector: 'app-standard-deviation', template: TEMPLATE })
export class StandardDeviation extends GlossaryEntry {
    protected readonly title = 'Standardabweichung';
    protected readonly lead = `$s = \\sqrt{\\frac{1}{n-1}\\sum_i (x_i - \\bar x)^2}$ (Gl. I.5)`;
    protected readonly body = `
Sie beschreibt, wie weit eine einzelne Messung typischerweise vom Mittelwert abweicht. Sind die Messwerte normalverteilt,
liegen etwa 68&nbsp;% von ihnen im Bereich $\\bar x \\pm s$. Mehr Messungen machen $s$ nicht kleiner, sie bestimmen es nur
genauer.`;
}

@Component({ selector: 'app-systematic-error', template: TEMPLATE })
export class SystematicError extends GlossaryEntry {
    protected readonly title = 'Systematischer und statistischer Fehler';
    protected readonly lead = `Ein systematischer Fehler verschiebt alle Messungen gleich, ein statistischer jede anders.`;
    protected readonly body = `
Eine Stoppuhr, die zu langsam geht, verfälscht jede Zeit auf dieselbe Weise: systematisch. Die Reaktionszeit beim Drücken
fällt jedes Mal etwas anders aus: statistisch. Nur der statistische Fehler wird durch Wiederholen und Mitteln kleiner. Sind
beide unabhängig, werden sie quadratisch addiert (Gl. I.8).`;
}

@Component({ selector: 'app-independence', template: TEMPLATE })
export class Independence extends GlossaryEntry {
    protected readonly title = 'Unabhängige Messgrößen';
    protected readonly lead = `Die Abweichung der einen Größe sagt nichts über die Abweichung der anderen.`;
    protected readonly body = `
Eine mit dem Lineal gemessene Länge und eine mit der Stoppuhr gemessene Zeit sind unabhängig. Zwei Längen, die mit demselben
falsch geteilten Maßstab gemessen sind, sind es nicht: Ist die eine zu groß, ist es die andere auch. Nur für unabhängige
Größen gilt das Fehlerfortpflanzungsgesetz in der Form Gl. I.27; sonst kommt ein Term hinzu, der den Zusammenhang
(die Korrelation) berücksichtigt.`;
}
