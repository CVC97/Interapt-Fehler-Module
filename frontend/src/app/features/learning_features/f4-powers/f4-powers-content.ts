export const powersText1 = `
    Viele Formeln im Praktikum sind Produkte aus Potenzen, etwa mit $T^2$ oder $d^4$. Dafür gibt es eine einfache Regel.
    Für $f = C\\,x^a\\,y^b$ mit einer exakten Konstanten $C$ ist
    $$\\frac{\\partial f}{\\partial x} = C\\,a\\,x^{a-1}\\,y^b = a\\,\\frac{f}{x}$$
    und genauso $\\frac{\\partial f}{\\partial y} = b\\,\\frac{f}{y}$.
    Setzen Sie beides in das Fehlerfortpflanzungsgesetz ein und teilen Sie durch $f$:
    $$\\left(\\frac{\\sigma_f}{f}\\right)^2 = \\left(a\\,\\frac{\\sigma_x}{x}\\right)^2 + \\left(b\\,\\frac{\\sigma_y}{y}\\right)^2$$
    <strong>Der Exponent multipliziert den <a data-glossary="relative-error" class="glossary-link">relativen Fehler</a>.</strong>
    Sein Vorzeichen spielt keine Rolle, und exakte Konstanten wie $4\\pi^2$ fallen heraus. Mit $a = b = 1$ ist das die Regel
    für das Produkt von der vorigen Seite.
`;

export const powersText2 = `
    <strong>Beispiel: Fallbeschleunigung aus einem Pendel.</strong> Gemessen sind die Länge
    $\\ell = (1{,}000 \\pm 0{,}005)\\,\\text{m}$ und die Schwingungsdauer $T = (2{,}01 \\pm 0{,}02)\\,\\text{s}$ (ausgedachte Werte).
    Daraus folgt
    $$g = \\frac{4\\pi^2\\,\\ell}{T^2} \\approx 9{,}77\\,\\frac{\\text{m}}{\\text{s}^2}.$$
    <ol>
        <li><strong>Exponenten ablesen:</strong> $\\ell$ hat den Exponenten $1$, $T$ den Exponenten $-2$.</li>
        <li><strong>Beiträge ausrechnen:</strong> $1 \\cdot \\frac{0{,}005}{1{,}000} = 0{,}5\\,\\%$ von $\\ell$ und
            $2 \\cdot \\frac{0{,}02}{2{,}01} = 2{,}0\\,\\%$ von $T$.</li>
        <li><strong>Quadratisch addieren:</strong> $\\frac{\\sigma_g}{g} = \\sqrt{(0{,}5\\,\\%)^2 + (2{,}0\\,\\%)^2} \\approx 2{,}1\\,\\%$.</li>
        <li><strong>Zurückrechnen und runden:</strong> $\\sigma_g = 0{,}021 \\cdot 9{,}77\\,\\frac{\\text{m}}{\\text{s}^2} \\approx 0{,}2\\,\\frac{\\text{m}}{\\text{s}^2}$,
            also $g = (9{,}8 \\pm 0{,}2)\\,\\frac{\\text{m}}{\\text{s}^2}$.</li>
    </ol>
`;

export const powersText3 = `
    <strong>Aufgabe:</strong> Die Balken zeigen die beiden Beiträge und den Fehler von $g$, der gestrichelte Rahmen die Werte
    des Beispiels. Halbieren Sie zuerst nur den Fehler der Länge, dann nur den der Schwingungsdauer.
`;

export const powersText4 = `
    <strong>Was heißt das für die Messung?</strong> Mit halbiertem $\\sigma_\\ell$ bleibt $\\sigma_g/g$ bei $2{,}0\\,\\%$, mit
    halbiertem $\\sigma_T$ sinkt es auf $1{,}1\\,\\%$. Weil quadratisch addiert wird, bestimmt der größte Beitrag das Ergebnis
    fast allein. Rechnen Sie die Beiträge deshalb schon vor der Messung grob aus, und
    <strong>messen Sie das sorgfältig, was den Fehler bestimmt</strong>.
`;

export const powersText5 = `
    In diese vier Fallen gerät man leicht. Zu jeder gibt es eine Aufgabe.
`;

export const powersText6 = `
    <ul>
        <li><strong>Fehler eines Mittelwerts:</strong> $\\sigma_{\\bar x} = s/\\sqrt{n}$</li>
        <li><strong>Das Gesetz:</strong> $\\sigma_f^2 = \\left(\\frac{\\partial f}{\\partial x}\\sigma_x\\right)^2 + \\left(\\frac{\\partial f}{\\partial y}\\sigma_y\\right)^2 + \\dots$</li>
        <li><strong>Summe, Differenz:</strong> $\\sigma_f^2 = \\sigma_x^2 + \\sigma_y^2$</li>
        <li><strong>Produkt, Quotient:</strong> $\\left(\\frac{\\sigma_f}{f}\\right)^2 = \\left(\\frac{\\sigma_x}{x}\\right)^2 + \\left(\\frac{\\sigma_y}{y}\\right)^2$</li>
        <li><strong>Potenzen $C\\,x^a\\,y^b$:</strong> $\\left(\\frac{\\sigma_f}{f}\\right)^2 = \\left(a\\frac{\\sigma_x}{x}\\right)^2 + \\left(b\\frac{\\sigma_y}{y}\\right)^2$</li>
    </ul>
    <strong>Die vier Fallen</strong>
    <ol>
        <li>$T^2$ ist nicht $T_1 \\cdot T_2$: Der relative Fehler zählt $2$-fach, nicht $\\sqrt{2}$-fach.</li>
        <li>Steht eine Größe an mehreren Stellen oder in einer Summe oder Differenz, gilt die Potenzregel nicht: volles Gesetz.</li>
        <li>Ein gemeinsamer Fehler mittelt sich nicht heraus: erst mit den unabhängigen Fehlern mitteln, dann den gemeinsamen
            quadratisch addieren.</li>
        <li>Ergebnis und Fehler an derselben Stelle runden.</li>
    </ol>
`;

export const powersText7 = `
    Sind Sie aus einem Lernmodul hierhergekommen? Es ist im anderen Tab noch dort geöffnet, wo Sie es verlassen haben.
`;
