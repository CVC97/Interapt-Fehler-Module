export const slopeText1 = `
    Zuerst eine Formel $f(x)$ mit nur einer Messgröße. Sie setzen den Wert $\\bar x$ ein, dessen Fehler $\\sigma_x$ Sie kennen.
    Wie groß ist dann der Fehler $\\sigma_f$ des Ergebnisses? Überlegen Sie, bevor Sie weiterlesen:
`;

export const slopeText2 = `
    <strong>Aufgabe:</strong> Unter der $x$-Achse sehen Sie den Bereich $\\bar x \\pm \\sigma_x$ (blau). Die Tangente überträgt
    ihn auf die $f$-Achse (rot). Schieben Sie $\\bar x$ bei gleichem $\\sigma_x$ von der flachen zur steilen Stelle der
    Parabel und beobachten Sie den roten Bereich. Wählen Sie danach andere Funktionen.
`;

export const slopeText3 = `
    Eine steile Kurve streckt den Fehler, eine flache staucht ihn. Der Faktor ist der Betrag der Steigung bei $\\bar x$, also
    $$\\sigma_f = \\left|f'(\\bar x)\\right|\\,\\sigma_x.$$
    Der Betrag steht da, weil ein Fehler kein Vorzeichen hat: Auch eine fallende Kurve wie $1/x$ überträgt ihn.<br><br>
    <strong>Beispiel:</strong> Für $f(x) = x^2$ ist $\\sigma_f = 2\\bar x\\,\\sigma_x$. Mit $\\sigma_x = 0{,}1$ ergibt das bei
    $\\bar x = 1$ den Fehler $0{,}2$, bei $\\bar x = 3$ den Fehler $0{,}6$.
`;

export const slopeText4 = `
    <strong>Nur für kleine Fehler.</strong> Das Gesetz ersetzt die Kurve durch ihre Tangente, den Anfang der Taylorreihe:
    $$f(x) \\approx f(\\bar x) + f'(\\bar x)\\,(x - \\bar x).$$
    Stellen Sie in der Simulation $\\sigma_x$ groß ein: Der graue Bereich, den die Kurve selbst liefert, passt dann
    nicht mehr zum roten und liegt nicht mehr symmetrisch um $f(\\bar x)$. Ist $\\sigma_x$ so klein, dass sich die Steigung
    innerhalb von $\\bar x \\pm \\sigma_x$ kaum ändert, sind beide gleich.
`;

export const slopeText5 = `
    Manchmal rechnen Sie Messwerte um, bevor Sie sie auftragen, zum Beispiel logarithmisch. Auch dafür brauchen Sie nur die
    Ableitung.
`;
