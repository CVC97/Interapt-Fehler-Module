import { Component, Directive, Inject, PLATFORM_ID } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { DomSanitizer, SafeHtml } from '@angular/platform-browser';
import { GlossaryBase } from './glossary-base';

// The unit's glossary entries. The modules have one folder with four files per term; these are short and all alike,
// so they share one template, and an entry is only its texts. The script's equation numbers stand here and nowhere else
// (script-references.spec.ts), with the edition they come from: a new edition may renumber them.
const SCRIPT_EDITION = '2025/26';

@Directive()
abstract class GlossaryEntry extends GlossaryBase {
    protected abstract readonly title: string;
    protected abstract readonly lead: string;
    protected abstract readonly body: string;
    protected readonly script: string | null = null;     // where the script has the formula
    protected readonly edition = SCRIPT_EDITION;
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
            @if (script) {
                <p class="script-reference">Im Skript ({{ edition }}): {{ script }}</p>
            }
        </div>
    </div>
</div>`;

const STYLES = '.script-reference { margin: 1rem 0 0; font-size: 0.85rem; color: var(--text-muted); }';


@Component({ selector: 'app-mean-error', template: TEMPLATE, styles: STYLES })
export class MeanError extends GlossaryEntry {
    protected readonly title = 'Fehler des Mittelwerts';
    protected readonly lead = `$\\sigma_{\\bar x} = s/\\sqrt{n}$`;
    protected override readonly script = 'Gl. I.6';
    protected readonly body = `
Er sagt, wie weit der Mittelwert aus $n$ Messungen typischerweise vom wahren Wert abweicht. Mit der Zahl der Messungen wird
er kleiner, aber langsam: Für den halben Fehler braucht es viermal so viele Messungen. Das gilt nur für den statistischen
Anteil; ein systematischer Fehler bleibt.`;
}

@Component({ selector: 'app-partial-derivative', template: TEMPLATE, styles: STYLES })
export class PartialDerivative extends GlossaryEntry {
    protected readonly title = 'Partielle Ableitung';
    protected readonly lead = `$\\frac{\\partial f}{\\partial x}$: nach $x$ ableiten, alles andere wie eine Konstante behandeln.`;
    protected readonly body = `
Sie gibt an, wie schnell sich $f$ ändert, wenn sich nur $x$ ändert. Für $f = x^2 y$ ist
$$\\frac{\\partial f}{\\partial x} = 2xy \\qquad\\text{und}\\qquad \\frac{\\partial f}{\\partial y} = x^2.$$
In der Fehlerfortpflanzung wird sie an der Stelle der Bestwerte $\\bar x$, $\\bar y$ berechnet.`;
}

@Component({ selector: 'app-relative-error', template: TEMPLATE, styles: STYLES })
export class RelativeError extends GlossaryEntry {
    protected readonly title = 'Relativer Fehler';
    protected readonly lead = `$\\sigma_x/\\bar x$: der Fehler im Verhältnis zum Wert, meist in Prozent.`;
    protected readonly body = `
Eine Länge von $(20{,}0 \\pm 0{,}1)\\,\\text{cm}$ hat den absoluten Fehler $0{,}1\\,\\text{cm}$ und den relativen Fehler
$0{,}1/20{,}0 = 0{,}5\\,\\%$. Der relative Fehler hat keine Einheit. Deshalb lassen sich mit ihm die Fehler verschiedener
Größen vergleichen, etwa einer Länge und einer Zeit.`;
}

@Component({ selector: 'app-standard-deviation', template: TEMPLATE, styles: STYLES })
export class StandardDeviation extends GlossaryEntry {
    protected readonly title = 'Standardabweichung';
    protected readonly lead = `$s = \\sqrt{\\frac{1}{n-1}\\sum_i (x_i - \\bar x)^2}$`;
    protected override readonly script = 'Gl. I.5';
    protected readonly body = `
Sie beschreibt, wie weit eine einzelne Messung typischerweise vom Mittelwert abweicht. Sind die Messwerte normalverteilt,
liegen etwa 68&nbsp;% von ihnen im Bereich $\\bar x \\pm s$. Mehr Messungen machen $s$ nicht kleiner, sie bestimmen es nur
genauer.`;
}

@Component({ selector: 'app-systematic-error', template: TEMPLATE, styles: STYLES })
export class SystematicError extends GlossaryEntry {
    protected readonly title = 'Systematischer und statistischer Fehler';
    protected readonly lead = `Ein systematischer Fehler verschiebt alle Messungen gleich, ein statistischer jede anders.`;
    protected override readonly script = 'Gl. I.8';
    protected readonly body = `
Eine Stoppuhr, die zu langsam geht, verfälscht jede Zeit auf dieselbe Weise: systematisch. Die Reaktionszeit beim Drücken
fällt jedes Mal etwas anders aus: statistisch. Nur der statistische Fehler wird durch Wiederholen und Mitteln kleiner. Sind
beide unabhängig, werden sie quadratisch addiert:
$$\\sigma_x = \\sqrt{\\left(\\sigma_x^{\\text{syst.}}\\right)^2 + \\left(\\sigma_x^{\\text{stat.}}\\right)^2}.$$`;
}

@Component({ selector: 'app-independence', template: TEMPLATE, styles: STYLES })
export class Independence extends GlossaryEntry {
    protected readonly title = 'Unabhängige Messgrößen';
    protected readonly lead = `Die Abweichung der einen Größe sagt nichts über die Abweichung der anderen.`;
    protected readonly body = `
Eine mit dem Lineal gemessene Länge und eine mit der Stoppuhr gemessene Zeit sind unabhängig. Zwei Längen, die mit demselben
falsch geteilten Maßstab gemessen sind, sind es nicht: Ist die eine zu groß, ist es die andere auch. Nur für unabhängige
Größen werden die Beiträge einfach quadratisch addiert; sonst kommt ein Term hinzu, der den Zusammenhang
(die Korrelation) berücksichtigt.`;
}

@Component({ selector: 'app-device-error', template: TEMPLATE, styles: STYLES })
export class DeviceError extends GlossaryEntry {
    protected readonly title = 'Fehler eines Messgeräts';
    protected readonly lead = `Wie weit die Anzeige eines Geräts vom wahren Wert abweichen darf, auch wenn nichts streut.`;
    protected override readonly script = 'Gl. I.4 und der Text danach';
    protected readonly body = `
<ul>
    <li><strong>Längenmessgeräte:</strong>
        $$\\frac{\\sigma_x}{x} = \\frac{1\\text{ Skalenteil}}{\\text{Skalenteile bei Vollausschlag}}$$
        Ein Maßstab mit $1000$ Skalenteilen hat also den relativen Fehler $0{,}1\\,\\%$. Bei $50\\,\\text{cm}$ sind das
        $0{,}5\\,\\text{mm}$.</li>
    <li><strong>Stoppuhr:</strong> kleinster Skalenwert plus $0{,}005$ mal den Messwert.</li>
    <li><strong>Flüssigkeitsthermometer:</strong> etwa ein Strichabstand.</li>
    <li><strong>Elektrische Messgeräte:</strong> Die Güteklasse gibt den Fehler in Prozent vom Vollausschlag an. Er gilt für
        alle Werte in diesem Messbereich.</li>
</ul>
Es ist ein systematischer Fehler: Wiederholen macht ihn nicht kleiner.`;
}

@Component({ selector: 'app-regression-error', template: TEMPLATE, styles: STYLES })
export class RegressionError extends GlossaryEntry {
    protected readonly title = 'Fehler aus der Regression';
    protected readonly lead = `$\\sigma_m$ und $\\sigma_b$: wie genau Steigung und Achsenabschnitt einer Ausgleichsgeraden $y = mx + b$ bestimmt sind.`;
    protected override readonly script = 'Gl. I.13 und I.14; mit Messfehlern Abschnitt I.7.2';
    protected readonly body = `
<strong>Ohne bekannte Fehler der Messpunkte</strong> folgen sie daraus, wie stark die $n$ Punkte um die Gerade streuen:
$$\\sigma_m^2 = \\frac{n\\sum (y_i - b - mx_i)^2}{(n-2)\\left(n\\sum x_i^2 - \\left(\\sum x_i\\right)^2\\right)}, \\qquad
\\sigma_b^2 = \\frac{\\sum x_i^2 \\cdot \\sum (y_i - b - mx_i)^2}{(n-2)\\left(n\\sum x_i^2 - \\left(\\sum x_i\\right)^2\\right)}.$$
<strong>Haben die $y_i$ bekannte Fehler $\\sigma_i$</strong>, zählt jeder Punkt mit dem Gewicht $1/\\sigma_i^2$:
$$\\sigma_m = \\sqrt{\\frac{1}{\\Delta}\\sum\\frac{1}{\\sigma_i^2}}, \\qquad
\\sigma_b = \\sqrt{\\frac{1}{\\Delta}\\sum\\frac{x_i^2}{\\sigma_i^2}}, \\qquad
\\Delta = \\sum\\frac{1}{\\sigma_i^2}\\sum\\frac{x_i^2}{\\sigma_i^2} - \\left(\\sum\\frac{x_i}{\\sigma_i^2}\\right)^2.$$`;
}

@Component({ selector: 'app-error-propagation', template: TEMPLATE, styles: STYLES })
export class ErrorPropagation extends GlossaryEntry {
    protected readonly title = 'Fehlerfortpflanzungsgesetz';
    protected readonly lead = `Steigung mal Fehler, für jede Messgröße, quadratisch addiert.`;
    protected override readonly script = 'Gl. I.27 bis I.29';
    protected readonly body = `
Wird $f$ aus den Messgrößen $x$ und $y$ mit den Fehlern $\\sigma_x$ und $\\sigma_y$ berechnet, hat es den Fehler
$$\\sigma_f = \\sqrt{\\left(\\frac{\\partial f}{\\partial x}\\,\\sigma_x\\right)^2 + \\left(\\frac{\\partial f}{\\partial y}\\,\\sigma_y\\right)^2}.$$
Zwei Fälle kommen oft vor:
<ul>
    <li><strong>Summe und Differenz:</strong> $\\sigma_f^2 = \\sigma_x^2 + \\sigma_y^2$</li>
    <li><strong>Produkt und Quotient:</strong> $\\left(\\frac{\\sigma_f}{f}\\right)^2 = \\left(\\frac{\\sigma_x}{x}\\right)^2 + \\left(\\frac{\\sigma_y}{y}\\right)^2$</li>
</ul>
Das Gesetz gilt für kleine Fehler und für Messgrößen, die unabhängig voneinander sind.`;
}
