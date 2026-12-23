export const sigmaText1 = `
    Die Fehlerfortpflanzung rechnet aus den Fehlern Ihrer Messgrößen den Fehler des Ergebnisses aus. Sie ist nur so gut
    wie die Fehler, die Sie einsetzen. Die erste Frage lautet deshalb immer: <strong>Welchen Wert setze ich in die Formel
    ein, und wie groß ist der Fehler genau dieses Werts?</strong>
`;

export const sigmaText2 = `
    Oft ist der eingesetzte Wert ein Mittelwert $\\bar x$ aus $n$ Messungen. Dann gibt es zwei Größen, die leicht
    verwechselt werden:
    <ul>
        <li>Die <a data-glossary="standard-deviation" class="glossary-link">Standardabweichung</a> $s$ (Gl. I.5) sagt, wie
            weit eine <strong>einzelne Messung</strong> typischerweise vom Mittelwert abweicht. Sie beschreibt das
            Messverfahren und wird durch mehr Messungen nicht kleiner.</li>
        <li>Der <a data-glossary="mean-error" class="glossary-link">Fehler des Mittelwerts</a> $\\sigma_{\\bar x} = s/\\sqrt{n}$
            (Gl. I.6) sagt, wie weit der <strong>Mittelwert</strong> typischerweise vom wahren Wert abweicht. Er wird mit
            der Zahl der Messungen kleiner.</li>
    </ul>
    In die Formel setzen Sie den Mittelwert ein. Zu ihm gehört $s/\\sqrt{n}$, nicht $s$.
`;

export const sigmaText3 = `
    Zehn Messungen derselben Zeit (ausgedachte Werte). Die einzelnen Werte streuen mit $s$; der Mittelwert ist um den
    Faktor $\\sqrt{10} \\approx 3$ genauer bekannt.
`;

export const sigmaText4 = `
    <strong>Woher der Fehler kommt</strong>, hängt davon ab, wie Sie zu dem Wert gekommen sind:
    <ul>
        <li><strong>Mehrfach gemessen:</strong> $s/\\sqrt{n}$, wie oben.</li>
        <li><strong>Einmal abgelesen:</strong> der Fehler des Messgeräts. Für Längen und Zeiger gibt das Skript Gl. I.4 an,
            für die Stoppuhr den kleinsten Skalenwert plus $0{,}005$ mal den Messwert.</li>
        <li><strong>Aus einer Regression:</strong> Steigung $m$ und Achsenabschnitt $b$ haben eigene Fehler $\\sigma_m$ und
            $\\sigma_b$ (Gl. I.13 und I.14, oder Abschnitt I.7.2, wenn die Messpunkte Fehler haben).</li>
    </ul>
    Kennen Sie den <a data-glossary="systematic-error" class="glossary-link">statistischen und den systematischen
    Fehler</a>, addieren Sie beide quadratisch (Gl. I.8):
    $$\\sigma_x = \\sqrt{\\left(\\sigma_x^{\\text{syst.}}\\right)^2 + \\left(\\sigma_x^{\\text{stat.}}\\right)^2}.$$
`;

export const sigmaText5 = `
    <strong>Viele Schwingungen auf einmal.</strong> Messen Sie die Zeit $t$ für $N$ Schwingungen, ist die Dauer einer
    Schwingung $T = t/N$. Die Zahl $N$ ist abgezählt und hat keinen Fehler. Ein Fehler beim Starten und Stoppen trifft die
    ganze Zeit $t$ nur einmal und verteilt sich auf alle Schwingungen:
    $$\\sigma_T = \\frac{\\sigma_t}{N}.$$
`;
