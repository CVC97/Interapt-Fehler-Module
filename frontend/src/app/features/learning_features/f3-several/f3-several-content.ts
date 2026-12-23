export const severalText1 = `
    Meist hängt das Ergebnis von mehreren Messgrößen ab. Das Beispiel des Skripts ist die Fläche $A = x \\cdot y$ eines
    Rechtecks. Gemessen sind $x = (20{,}0 \\pm 0{,}1)\\,\\text{cm}$ und $y = (10{,}0 \\pm 0{,}1)\\,\\text{cm}$.<br><br>
    Jede Größe für sich können Sie schon behandeln: Steigung mal Fehler. Die Steigung ist jetzt die
    <a data-glossary="partial-derivative" class="glossary-link">partielle Ableitung</a>, bei der die andere Größe fest bleibt:
    <ul>
        <li>Beitrag von $x$: $\\left|\\frac{\\partial A}{\\partial x}\\right|\\sigma_x = \\bar y\\,\\sigma_x$ $= 10{,}0\\,\\text{cm} \\cdot 0{,}1\\,\\text{cm}$ $= 1{,}0\\,\\text{cm}^2$</li>
        <li>Beitrag von $y$: $\\left|\\frac{\\partial A}{\\partial y}\\right|\\sigma_y = \\bar x\\,\\sigma_y$ $= 20{,}0\\,\\text{cm} \\cdot 0{,}1\\,\\text{cm}$ $= 2{,}0\\,\\text{cm}^2$</li>
    </ul>
`;

export const severalText2 = `
    <strong>Aufgabe:</strong> Die Simulation würfelt $10\\,000$ Messpaare $(x, y)$ mit den eingestellten Fehlern und berechnet
    aus jedem die Fläche. Links sehen Sie einen Teil der Paare, rechts das Histogramm aller Flächen. Welche der beiden Summen
    beschreibt seine Breite? Ändern Sie auch $\\sigma_x$ und $\\sigma_y$.
`;

export const severalText3 = `
    Die Breite passt zur quadratischen Summe:
    $$\\sigma_A = \\sqrt{1{,}0^2 + 2{,}0^2}\\,\\text{cm}^2 \\approx 2{,}2\\,\\text{cm}^2.$$
    Wer einfach addiert, nimmt an, dass beide Messwerte gleichzeitig in dieselbe Richtung abweichen. Das kommt vor, aber
    selten: Nur bei etwa einem von 40 Paaren sind beide Werte um mehr als ihren Fehler zu groß. Viel öfter ist nur einer
    der beiden weit daneben, oder die Abweichungen gleichen sich teilweise aus.
`;

export const severalText4 = `
    <strong>Das <a data-glossary="error-propagation" class="glossary-link">Fehlerfortpflanzungsgesetz</a></strong> fasst das zusammen:
    $$\\sigma_f = \\sqrt{\\left(\\frac{\\partial f}{\\partial x}\\,\\sigma_x\\right)^2 + \\left(\\frac{\\partial f}{\\partial y}\\,\\sigma_y\\right)^2}$$
    Gliedweise gelesen: <strong>Steigung mal Fehler, für jede Größe, quadratisch addiert.</strong> Jede weitere Messgröße
    bringt einen weiteren Term mit. Zwei Fälle kommen so oft vor, dass man sie sich merkt:
    <ul>
        <li><strong>Summe und Differenz:</strong> Die Fehler selbst werden quadratisch addiert:
            $$\\sigma_f^2 = \\sigma_x^2 + \\sigma_y^2$$</li>
        <li><strong>Produkt und Quotient:</strong> Die
            <a data-glossary="relative-error" class="glossary-link">relativen Fehler</a> werden quadratisch addiert:
            $$\\left(\\frac{\\sigma_f}{f}\\right)^2 = \\left(\\frac{\\sigma_x}{x}\\right)^2 + \\left(\\frac{\\sigma_y}{y}\\right)^2$$</li>
    </ul>
`;

export const severalText5 = `
    <strong>Die Bedingung:</strong> $x$ und $y$ müssen
    <a data-glossary="independence" class="glossary-link">unabhängig</a> voneinander sein. Messen Sie beide Kanten mit
    demselben falsch geteilten Maßstab, weichen beide in dieselbe Richtung ab, und die quadratische Addition gibt einen zu
    kleinen Fehler. Auf der nächsten Seite begegnen Ihnen zwei Fälle, in denen das wichtig wird.
`;
