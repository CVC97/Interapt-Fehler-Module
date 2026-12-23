import { SingleChoiceQuestion } from '../../../shared/evaluation/question.types';

export const question1: SingleChoiceQuestion = {
    questionId: 'f3-several-1-rechteck',
    question: 'Die Beiträge sind $1{,}0\\,\\text{cm}^2$ und $2{,}0\\,\\text{cm}^2$. Was erwarten Sie für den Fehler $\\sigma_A$ der Fläche?',
    options: [
        { value: 'answer1', label: 'Etwas mehr als $2{,}0\\,\\text{cm}^2$, aber deutlich weniger als $3{,}0\\,\\text{cm}^2$.' },
        { value: 'answer2', label: '$3{,}0\\,\\text{cm}^2$: Beide Beiträge addieren sich.' },
        { value: 'answer3', label: '$2{,}0\\,\\text{cm}^2$: Es zählt nur der größere Beitrag.' },
        { value: 'answer4', label: '$1{,}5\\,\\text{cm}^2$: der Mittelwert der beiden Beiträge.' },
    ],
    correctAnswer: 'answer1',
    containerId: 'question1-container',
    successMessage: 'Beide Messwerte weichen selten gleichzeitig weit in dieselbe Richtung ab. Der Fehler liegt deshalb unter der Summe, aber über dem größeren Beitrag. Wie viel genau, zeigt die Simulation.',
    incorrectMessage: 'Überlegen Sie, wie oft beide Messwerte gleichzeitig zu groß sind.',
    answerFeedback: {
        answer2: 'So groß wird die Abweichung, wenn beide Messwerte um ihren vollen Fehler in dieselbe Richtung abweichen. Wie oft kommt das vor?',
        answer3: 'Der größere Beitrag überwiegt. Aber wäre das Ergebnis dann nicht genauso genau, als hätte $x$ gar keinen Fehler?',
        answer4: 'Schon $y$ allein trägt $2{,}0\\,\\text{cm}^2$ bei. Kann der Fehler kleiner werden, wenn eine zweite ungenaue Größe dazukommt?',
    },
};

export const question2: SingleChoiceQuestion = {
    questionId: 'f3-several-2-differenz',
    question: 'Sie bilden die Differenz $\\Delta = x - y$ mit $x = (10{,}0 \\pm 0{,}1)\\,\\text{cm}$ und $y = (3{,}0 \\pm 0{,}1)\\,\\text{cm}$. Wie groß ist ihr Fehler?',
    options: [
        { value: 'answer1', label: '$\\sigma_\\Delta \\approx 0{,}14\\,\\text{cm}$' },
        { value: 'answer2', label: '$\\sigma_\\Delta = 0$, weil sich die gleichen Fehler wegheben.' },
        { value: 'answer3', label: '$\\sigma_\\Delta = 0{,}1\\,\\text{cm}$, wie bei $x$ und $y$.' },
        { value: 'answer4', label: '$\\sigma_\\Delta = 0{,}2\\,\\text{cm}$' },
    ],
    correctAnswer: 'answer1',
    containerId: 'question2-container',
    successMessage: 'Die Steigungen sind $+1$ und $-1$, und das Quadrat vergisst das Vorzeichen: $\\sigma_\\Delta = \\sqrt{0{,}1^2 + 0{,}1^2}\\,\\text{cm} \\approx 0{,}14\\,\\text{cm}$. Bei einer Differenz fast gleicher Werte kann dieser Fehler so groß werden wie das Ergebnis selbst.',
    incorrectMessage: 'Setzen Sie $f = x - y$ in das Fehlerfortpflanzungsgesetz ein. Was wird aus dem Minuszeichen?',
    answerFeedback: {
        answer2: 'Dafür müssten beide Messwerte immer um gleich viel in dieselbe Richtung abweichen. Was gilt für unabhängige Messungen, und was macht das Quadrat aus dem Minuszeichen?',
        answer3: 'Beide Größen tragen bei. Was ergibt die quadratische Summe zweier gleich großer Beiträge?',
        answer4: 'Das ist die einfache Summe. Wie werden die Beiträge unabhängiger Größen addiert?',
    },
};
