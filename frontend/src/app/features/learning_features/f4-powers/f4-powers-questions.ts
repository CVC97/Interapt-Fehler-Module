import { NumericQuestion, SingleChoiceQuestion } from '../../../shared/evaluation/question.types';

export const question1: SingleChoiceQuestion = {
    questionId: 'f4-powers-1-halbieren',
    question: 'Sie können im Beispiel eine der beiden Messungen so verbessern, dass ihr Fehler halb so groß wird. Welche lohnt sich?',
    options: [
        { value: 'answer1', label: 'Die Schwingungsdauer $T$' },
        { value: 'answer2', label: 'Die Länge $\\ell$' },
        { value: 'answer3', label: 'Beide gleich: Halber Fehler ist halber Fehler.' },
        { value: 'answer4', label: 'Keine: Es hilft nur, beide zugleich zu verbessern.' },
    ],
    correctAnswer: 'answer1',
    containerId: 'question1-container',
    successMessage: '$T$ trägt $2{,}0\\,\\%$ bei, $\\ell$ nur $0{,}5\\,\\%$. Prüfen Sie in der Simulation, wie viel das Halbieren jeweils bringt.',
    incorrectMessage: 'Vergleichen Sie die beiden Beiträge $0{,}5\\,\\%$ und $2{,}0\\,\\%$.',
    answerFeedback: {
        answer2: 'Die Länge trägt nur $0{,}5\\,\\%$ bei. Was bleibt von $\\sqrt{(0{,}5\\,\\%)^2 + (2{,}0\\,\\%)^2}$ übrig, wenn der kleine Beitrag noch kleiner wird?',
        answer3: 'Die beiden Beiträge sind verschieden groß und werden quadriert. Welcher bestimmt die Summe?',
        answer4: 'Rechnen Sie aus, was von $\\sqrt{(0{,}5\\,\\%)^2 + (2{,}0\\,\\%)^2}$ übrig bleibt, wenn nur der größere Beitrag halbiert wird.',
    },
};

export const question2: NumericQuestion = {
    questionId: 'f4-powers-2-quadrat',
    question: '<strong>Falle 1: das Quadrat.</strong><br>Eine Schwingungsdauer ist auf $1{,}5\\,\\%$ genau gemessen. Wie groß ist der relative Fehler von $T^2$?',
    unit: '%',
    unitText: '%',
    reference: 3,
    tolerance: 0.03,
    correctAnswerText: 'zweimal der relative Fehler von T',
    containerId: 'question2-container',
    successMessage: '$2 \\cdot 1{,}5\\,\\% = 3\\,\\%$. $T^2$ ist nicht das Produkt zweier unabhängiger Messungen $T_1 \\cdot T_2$: Es ist zweimal derselbe Wert mit derselben Abweichung, und die zählt voll doppelt.',
    incorrectMessage: 'Wenden Sie die Potenzregel mit dem Exponenten 2 an.',
    slipHints: [
        { factor: Math.SQRT1_2, message: 'Sie haben mit $\\sqrt{2}$ multipliziert, also $T^2$ wie zwei unabhängige Messungen $T_1 \\cdot T_2$ behandelt. Kann sich die Abweichung von $T$ mit sich selbst teilweise ausgleichen?' },
        { factor: 0.5, message: 'Das ist der relative Fehler von $T$ selbst. Was macht der Exponent damit?' },
        { factor: 0.75, message: 'Sie haben den relativen Fehler quadriert. Der Exponent <em>multipliziert</em> ihn.' },
    ],
};

export const question3: SingleChoiceQuestion = {
    questionId: 'f4-powers-3-doppelt',
    question: '<strong>Falle 2: eine Größe steht zweimal da.</strong><br>Sie berechnen $f = \\dfrac{x}{x - y}$ mit $x = 10{,}0 \\pm 0{,}1$ und $y = 3{,}0 \\pm 0{,}1$. Wie bestimmen Sie $\\sigma_f$?',
    options: [
        { value: 'answer1', label: 'Mit dem vollen Gesetz: $f$ nach $x$ und nach $y$ ableiten, jede Ableitung mit ihrem Fehler multiplizieren, quadratisch addieren.' },
        { value: 'answer2', label: 'Zuerst den Fehler von $x - y$ ausrechnen, dann die relativen Fehler von Zähler und Nenner quadratisch addieren.' },
        { value: 'answer3', label: 'Mit der Potenzregel: $x$ hat den Exponenten $1$, $y$ den Exponenten $-1$.' },
        { value: 'answer4', label: '$x$ kürzt sich heraus, es zählt nur der Fehler von $y$.' },
    ],
    correctAnswer: 'answer1',
    containerId: 'question3-container',
    successMessage: 'Mit $\\frac{\\partial f}{\\partial x} = \\frac{-y}{(x-y)^2}$ und $\\frac{\\partial f}{\\partial y} = \\frac{x}{(x-y)^2}$ ergibt sich $\\sigma_f \\approx 0{,}021$. Wer Zähler und Nenner wie unabhängige Größen behandelt, erhält $0{,}032$, rund die Hälfte zu viel: In beiden steckt dasselbe $x$ mit derselben Abweichung.',
    incorrectMessage: 'Prüfen Sie, ob Zähler und Nenner unabhängig voneinander sind.',
    answerFeedback: {
        answer2: 'Diese Rechnung setzt voraus, dass Zähler und Nenner unabhängig sind. Was geschieht mit dem Nenner, wenn $x$ zu groß gemessen ist?',
        answer3: 'Die Potenzregel gilt für Produkte aus Potenzen $C\\,x^a\\,y^b$. Lässt sich $x/(x-y)$ so schreiben?',
        answer4: 'Aus einer Differenz lässt sich nicht kürzen. Ändert sich $f$, wenn Sie statt $x = 10{,}0$ den Wert $10{,}1$ einsetzen?',
    },
};

export const question4: SingleChoiceQuestion = {
    questionId: 'f4-powers-4-gemeinsam',
    question: '<strong>Falle 3: ein gemeinsamer Fehler.</strong><br>Aus fünf Messungen berechnen Sie fünf Ergebnisse und mitteln sie. In jedes geht derselbe, nur einmal gemessene Durchmesser $d$ ein und trägt $2\\,\\%$ bei; alle übrigen Fehler sind unabhängig und machen je Ergebnis $1\\,\\%$ aus. Wie genau ist der Mittelwert?',
    options: [
        { value: 'answer1', label: 'Auf etwa $2\\,\\%$: Der Beitrag von $d$ bleibt ganz erhalten.' },
        { value: 'answer2', label: 'Auf etwa $1\\,\\%$: Jedes Ergebnis hat $2{,}2\\,\\%$, geteilt durch $\\sqrt{5}$.' },
        { value: 'answer3', label: 'Auf etwa $0{,}4\\,\\%$: Es zählen nur die unabhängigen Fehler, geteilt durch $\\sqrt{5}$.' },
        { value: 'answer4', label: 'Auf $2{,}2\\,\\%$: Mitteln hilft hier gar nicht.' },
    ],
    correctAnswer: 'answer1',
    containerId: 'question4-container',
    successMessage: 'Ist $d$ zu groß gemessen, sind alle fünf Ergebnisse in dieselbe Richtung verschoben, und der Mittelwert mit ihnen. Mitteln Sie zuerst nur mit den unabhängigen Fehlern, $1\\,\\%/\\sqrt{5} \\approx 0{,}4\\,\\%$, und addieren Sie den gemeinsamen danach quadratisch: $\\sqrt{(0{,}4\\,\\%)^2 + (2\\,\\%)^2} \\approx 2\\,\\%$.',
    incorrectMessage: 'Welcher der beiden Fehler ist bei allen fünf Ergebnissen derselbe?',
    answerFeedback: {
        answer2: 'Durch $\\sqrt{5}$ teilen darf man nur Fehler, die von Ergebnis zu Ergebnis verschieden ausfallen. Fällt der Fehler von $d$ fünfmal verschieden aus?',
        answer3: 'So weit stimmt der unabhängige Teil. Was geschieht mit dem Mittelwert, wenn $d$ zu groß gemessen ist?',
        answer4: 'Ein Teil des Fehlers wird durch das Mitteln durchaus kleiner. Welcher, und was bleibt übrig?',
    },
};

export const question5: SingleChoiceQuestion = {
    questionId: 'f4-powers-5-runden',
    question: '<strong>Falle 4: das Runden.</strong><br>Der Taschenrechner zeigt $\\rho = 7{,}8437\\,\\text{g/cm}^3$ und $\\sigma_\\rho = 0{,}0612\\,\\text{g/cm}^3$. Wie geben Sie das Ergebnis an?',
    options: [
        { value: 'answer1', label: '$\\rho = (7{,}84 \\pm 0{,}06)\\,\\text{g/cm}^3$' },
        { value: 'answer2', label: '$\\rho = (7{,}8437 \\pm 0{,}0612)\\,\\text{g/cm}^3$' },
        { value: 'answer3', label: '$\\rho = (7{,}8 \\pm 0{,}06)\\,\\text{g/cm}^3$' },
        { value: 'answer4', label: '$\\rho = (7{,}844 \\pm 0{,}06)\\,\\text{g/cm}^3$' },
    ],
    correctAnswer: 'answer1',
    containerId: 'question5-container',
    successMessage: 'Der Fehler sagt, welche Ziffern noch etwas bedeuten. Runden Sie ihn und geben Sie das Ergebnis bis zu derselben Stelle an (Skript, Abschnitt I.3). Gerundet wird erst am Ende, nicht in den Zwischenschritten.',
    incorrectMessage: 'Ergebnis und Fehler werden an derselben Stelle gerundet.',
    answerFeedback: {
        answer2: 'Der Wert ist schon in der zweiten Nachkommastelle unsicher. Was sagen die Stellen dahinter noch aus?',
        answer3: 'Der Fehler hat zwei Nachkommastellen, das Ergebnis eine. An welcher Stelle wird nach dem Skript gerundet?',
        answer4: 'Vergleichen Sie die letzte Stelle des Ergebnisses mit der letzten Stelle des Fehlers.',
    },
};
