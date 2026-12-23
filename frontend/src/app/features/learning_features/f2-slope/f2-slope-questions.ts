import { SingleChoiceQuestion } from '../../../shared/evaluation/question.types';

export const question1: SingleChoiceQuestion = {
    questionId: 'f2-slope-1-vorhersage',
    question: 'Sie berechnen $f(x) = x^2$, einmal mit $\\bar x = 1$ und einmal mit $\\bar x = 3$. Der Fehler ist beide Male $\\sigma_x = 0{,}1$. Was erwarten Sie für $\\sigma_f$?',
    options: [
        { value: 'answer1', label: 'Bei $\\bar x = 3$ ist $\\sigma_f$ dreimal so groß.' },
        { value: 'answer2', label: '$\\sigma_f$ ist beide Male gleich, weil $\\sigma_x$ gleich ist.' },
        { value: 'answer3', label: 'Bei $\\bar x = 1$ ist $\\sigma_f$ größer, weil der Fehler dort im Verhältnis zum Wert größer ist.' },
        { value: 'answer4', label: 'Bei $\\bar x = 3$ ist $\\sigma_f$ neunmal so groß, weil $f$ dort neunmal so groß ist.' },
    ],
    correctAnswer: 'answer1',
    containerId: 'question1-container',
    successMessage: 'Es kommt auf die Steigung $f\'(x) = 2x$ an: Sie ist bei $\\bar x = 3$ dreimal so groß wie bei $\\bar x = 1$. Die Simulation zeigt es.',
    incorrectMessage: 'Um wie viel ändert sich $x^2$, wenn sich $x$ um $0{,}1$ ändert?',
    answerFeedback: {
        answer2: 'Rechnen Sie nach: Um wie viel ändert sich $x^2$ von $1{,}0$ auf $1{,}1$, und um wie viel von $3{,}0$ auf $3{,}1$?',
        answer3: 'Der relative Fehler von $x$ ist dort größer. Gefragt ist aber $\\sigma_f$ selbst: Vergleichen Sie $1{,}1^2 - 1^2$ mit $3{,}1^2 - 3^2$.',
        answer4: 'Es kommt nicht auf die Größe von $f$ an, sondern darauf, wie schnell sich $f$ ändert. Vergleichen Sie $1{,}1^2 - 1^2$ mit $3{,}1^2 - 3^2$.',
    },
};

export const question2: SingleChoiceQuestion = {
    questionId: 'f2-slope-2-logarithmus',
    question: 'Sie tragen $\\ln x$ auf statt $x$. Welchen Fehler hat $\\ln x$?',
    options: [
        { value: 'answer1', label: '$\\sigma_{\\ln x} = \\sigma_x/\\bar x$' },
        { value: 'answer2', label: '$\\sigma_{\\ln x} = \\ln \\sigma_x$' },
        { value: 'answer3', label: '$\\sigma_{\\ln x} = \\sigma_x$' },
        { value: 'answer4', label: '$\\sigma_{\\ln x} = \\sigma_x/\\ln \\bar x$' },
    ],
    correctAnswer: 'answer1',
    containerId: 'question2-container',
    successMessage: 'Die Ableitung von $\\ln x$ ist $1/x$, also $\\sigma_{\\ln x} = \\sigma_x/\\bar x$: Der Fehler des Logarithmus ist der relative Fehler von $x$. Kleine Werte haben deshalb in einer logarithmischen Auftragung große Fehlerbalken.',
    incorrectMessage: 'Setzen Sie $f(x) = \\ln x$ in $\\sigma_f = |f\'(\\bar x)|\\,\\sigma_x$ ein.',
    answerFeedback: {
        answer2: 'Der Fehler wird nicht selbst in die Funktion eingesetzt. Welche Steigung hat $\\ln x$ an der Stelle $\\bar x$?',
        answer3: 'Das gälte nur für eine Kurve mit Steigung 1. Welche Steigung hat $\\ln x$ an der Stelle $\\bar x$?',
        answer4: 'Hier steht der Funktionswert $\\ln \\bar x$. Welche Größe der Kurve bestimmt, wie der Fehler übertragen wird?',
    },
};
