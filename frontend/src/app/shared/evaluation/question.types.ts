export interface QuestionOption {
    value: string;
    label: string;
}

/** an image as an answer: no question here uses it, but question-revision.ts is the same file as in the modules */
export interface ImageOption {
    value: string;
    imageSrc: string;
    label?: string;
    alt?: string;
}

export interface AdaptiveAnswerHint {
    message: string;
    conceptId?: string;
    order?: number;
    independent?: boolean;
    /** Connected concepts sharing one paragraph, in explicit reasoning order. */
    paragraphId?: string;
    combinedFeedback?: Record<string, string>;
}

export type AnswerFeedback = Record<string, string | AdaptiveAnswerHint | AdaptiveAnswerHint[]>;

export interface SingleChoiceQuestion {
    questionId: string;
    question: string;
    options: QuestionOption[];
    correctAnswer: string;
    containerId: string;
    successMessage?: string;
    emptySelectionMessage?: string;
    incorrectMessage?: string;
    answerFeedback?: Record<string, string>;
}

export interface MultipleChoiceQuestion {
    questionId: string;
    question: string;
    options: QuestionOption[];
    correctAnswers: string[];
    containerId: string;
    successMessage?: string;
    emptySelectionMessage?: string;
    incompleteMessage?: string;
    incorrectMessage?: string;
    answerFeedback?: AnswerFeedback;
}

/** a hint shown when the answer is about `factor` times the reference (a typical slip, e.g. the 4 in √(4Dt)) */
export interface NumericSlipHint {
    factor: number;
    message: string;
}

/**
 * Number question (shared/evaluation/numeric, from the diffusion module): a number field with a unit, checked against a
 * reference with a relative tolerance. In this unit the reference is part of the definition; in the modules the page
 * gives it at run time. German input with a decimal comma is accepted. Tracked as text, like the others.
 */
export interface NumericQuestion {
    questionId: string;
    question: string;
    unit: string;                   // HTML after the field, e.g. '·10<sup>−10</sup> m²/s'
    unitText: string;               // the same as plain text, for the summary and the report
    reference: number;              // in the unit asked for
    tolerance: number;              // relative, e.g. 0.05
    correctAnswerText: string;      // the expected answer in words, stored with the attempt
    containerId: string;
    successMessage: string;
    incorrectMessage: string;
    slipHints?: NumericSlipHint[];
}

export type AnyQuestion =
    | SingleChoiceQuestion
    | MultipleChoiceQuestion
    | NumericQuestion;
