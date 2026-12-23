import { MultipleChoiceQuestion, NumericQuestion, SingleChoiceQuestion } from '../../../shared/evaluation/question.types';

export const question1: SingleChoiceQuestion = {
    questionId: 'f1-sigma-1-mittelwert',
    question: 'Zehn Messungen einer Zeit ergeben den Mittelwert $\\bar t = 2{,}48\\,\\text{s}$ mit der Standardabweichung $s = 0{,}06\\,\\text{s}$. Sie setzen $\\bar t$ in eine Formel ein. Welchen Fehler setzen Sie ein?',
    options: [
        { value: 'answer1', label: '$\\sigma_t = 0{,}06\\,\\text{s}/\\sqrt{10} \\approx 0{,}02\\,\\text{s}$' },
        { value: 'answer2', label: '$\\sigma_t = 0{,}06\\,\\text{s}$' },
        { value: 'answer3', label: '$\\sigma_t = 0{,}06\\,\\text{s}/10 = 0{,}006\\,\\text{s}$' },
        { value: 'answer4', label: 'Die größte Abweichung eines der zehn Werte von $\\bar t$' },
    ],
    correctAnswer: 'answer1',
    containerId: 'question1-container',
    successMessage: 'Sie setzen den Mittelwert ein, also gehört sein Fehler dazu: $s/\\sqrt{n} \\approx 0{,}02\\,\\text{s}$. Die Standardabweichung $s$ wäre der Fehler, wenn Sie einen einzelnen der zehn Werte einsetzten.',
    incorrectMessage: 'Welcher Wert steht in der Formel: eine einzelne Messung oder der Mittelwert?',
    answerFeedback: {
        answer2: 'Das ist $s$, die Streuung der einzelnen Messung. In der Formel steht aber der Mittelwert aus zehn Messungen: Ist er genauer bekannt als eine einzelne?',
        answer3: 'Der Mittelwert ist genauer als eine Einzelmessung, aber nicht um den Faktor $n$. Wie hängt der Fehler des Mittelwerts in Gl. I.6 von $n$ ab?',
        answer4: 'Die größte Abweichung hängt vom Zufall eines einzigen Werts ab und wächst sogar mit der Zahl der Messungen. Welche Größe beschreibt, wie genau der Mittelwert bekannt ist?',
    },
};

export const question2: NumericQuestion = {
    questionId: 'f1-sigma-2-zehn-schwingungen',
    question: 'Zehn Schwingungen dauern zusammen $t = (18{,}4 \\pm 0{,}2)\\,\\text{s}$. Wie groß ist der Fehler $\\sigma_T$ der Dauer <em>einer</em> Schwingung?',
    unit: 's',
    unitText: 's',
    reference: 0.02,
    tolerance: 0.05,
    correctAnswerText: 'σ_T = σ_t/N',
    containerId: 'question2-container',
    successMessage: '$\\sigma_T = 0{,}2\\,\\text{s}/10 = 0{,}02\\,\\text{s}$, also $T = (1{,}84 \\pm 0{,}02)\\,\\text{s}$. Eine einzelne Schwingung mit derselben Stoppuhr hätte den zehnfachen Fehler.',
    incorrectMessage: 'Gehen Sie von $T = t/N$ aus. $N$ ist abgezählt und hat keinen Fehler.',
    slipHints: [
        { factor: 10, message: 'Das ist der Fehler der ganzen Zeit $t$. Wie viel davon entfällt auf eine Schwingung?' },
        { factor: Math.sqrt(10), message: 'Sie haben durch $\\sqrt{10}$ geteilt. Das gilt für den Mittelwert aus zehn getrennten Messungen. Hier wurde einmal gemessen, und das Ergebnis wird durch 10 geteilt.' },
    ],
};

export const question3: MultipleChoiceQuestion = {
    questionId: 'f1-sigma-3-quellen',
    question: 'Welche Aussagen treffen zu?',
    options: [
        { value: 'answer1', label: 'Setzen Sie die Steigung einer Ausgleichsgeraden ein, gehört ihr Fehler $\\sigma_m$ aus der Regression dazu.' },
        { value: 'answer2', label: 'Eine Länge, die Sie nur einmal ablesen, hat den Fehler des Messgeräts.' },
        { value: 'answer3', label: 'Eine Stoppuhr, die immer zu langsam geht, können Sie durch viele Wiederholungen ausgleichen.' },
        { value: 'answer4', label: 'Eine Länge, die Sie nur einmal ablesen, hat keinen Fehler, weil nichts streut.' },
    ],
    correctAnswers: ['answer1', 'answer2'],
    containerId: 'question3-container',
    successMessage: 'Jeder eingesetzte Wert bringt seinen eigenen Fehler mit: aus der Regression, vom Messgerät oder aus wiederholten Messungen. Wiederholen verkleinert nur den statistischen Fehler; ein systematischer bleibt.',
    incompleteMessage: 'Fragen Sie bei jeder Aussage: Wie ist der Wert entstanden, und welcher Fehler gehört dazu?',
    incorrectMessage: 'Fragen Sie bei jeder Aussage: Wie ist der Wert entstanden, und welcher Fehler gehört dazu?',
    answerFeedback: {
        answer1: 'Die Steigung ist hier der eingesetzte Wert. Woher kennen Sie, wie genau sie bestimmt ist?',
        answer2: 'Bei einer einzelnen Ablesung gibt es keine Streuung, aus der Sie einen Fehler berechnen könnten. Wodurch ist die Genauigkeit dann begrenzt?',
        answer3: 'Geht die Uhr bei jeder Messung um denselben Anteil nach, ist auch der Mittelwert verschoben. Welche Art von Fehler wird durch Wiederholen kleiner?',
        answer4: 'Auch ein Maßstab hat eine begrenzte Genauigkeit. Was gibt das Skript in Gl. I.4 für diesen Fall an?',
    },
};
