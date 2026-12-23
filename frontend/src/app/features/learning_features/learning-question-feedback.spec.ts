/// <reference types="node" />
// The modules' question checks (from the Pohl module): templates and question files must agree, and feedback must follow
// the conventions. Here also: every content string is shown, every glossary link leads somewhere, the formulas are valid.
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import * as f1Questions from './f1-sigma/f1-sigma-questions';
import * as f2Questions from './f2-slope/f2-slope-questions';
import * as f3Questions from './f3-several/f3-several-questions';
import * as f4Questions from './f4-powers/f4-powers-questions';
import * as f1Content from './f1-sigma/f1-sigma-content';
import * as f2Content from './f2-slope/f2-slope-content';
import * as f3Content from './f3-several/f3-several-content';
import * as f4Content from './f4-powers/f4-powers-content';
import { AdaptiveAnswerHint, AnyQuestion, NumericQuestion, SingleChoiceQuestion } from '../../shared/evaluation/question.types';
import { GLOSSARY_TERMS } from '../glossary/glossary-terms';
import { SingleChoice } from '../../shared/evaluation/single-choice/single-choice';
import { judgeNumber, slipHint } from '../../shared/evaluation/numeric/numeric';
import { ResultsTracking } from '../../core/services/results-tracking';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import katex from 'katex';
import { buildSelectionErrorMessage } from '../../shared/evaluation/multiple-choice-feedback';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { ASTWithSource, parseTemplate, TmplAstElement, TmplAstIfBlock, TmplAstNode } from '@angular/compiler';

type FeedbackQuestion = Extract<AnyQuestion, { correctAnswers: string[] }>;

type ChoiceQuestion = Exclude<AnyQuestion, NumericQuestion>;

function isFeedbackQuestion(question: AnyQuestion): question is FeedbackQuestion {
    return 'correctAnswers' in question;
}

function isNumericQuestion(question: AnyQuestion): question is NumericQuestion {
    return 'tolerance' in question;
}

const PAGES: { directory: string; questions: Record<string, AnyQuestion>; content: Record<string, string> }[] = [
    { directory: 'f1-sigma', questions: f1Questions, content: f1Content },
    { directory: 'f2-slope', questions: f2Questions, content: f2Content },
    { directory: 'f3-several', questions: f3Questions, content: f3Content },
    { directory: 'f4-powers', questions: f4Questions, content: f4Content },
];

const template = (directory: string) =>
    readFileSync(join(process.cwd(), 'src/app/features/learning_features', directory, `${directory}.html`), 'utf8');

const definitions = PAGES.flatMap(page => Object.values(page.questions));
const multipleChoiceQuestions = definitions.filter(isFeedbackQuestion);
const choiceQuestions = definitions.filter((q): q is ChoiceQuestion => !isNumericQuestion(q));
const numericQuestions = definitions.filter(isNumericQuestion);

function templateQuestionIds(page: typeof PAGES[number]): string[] {
    const parsed = parseTemplate(template(page.directory), page.directory);
    expect(parsed.errors).toBeNull();
    const ids: string[] = [];
    function visit(nodes: TmplAstNode[]) {
        for (const node of nodes) {
            if (node instanceof TmplAstIfBlock) {
                for (const branch of node.branches) {
                    const expression = branch.expression instanceof ASTWithSource ? branch.expression.source : '';
                    if (expression !== 'false') visit(branch.children);
                }
            } else if (node instanceof TmplAstElement) {
                const binding = node.inputs.find(input => input.name === 'questionId');
                if (binding) {
                    // 'q.question1.questionId' (or 'question1.questionId'): the question's export name
                    const parts = binding.value instanceof ASTWithSource ? binding.value.source?.split('.') ?? [] : [];
                    const name = parts[parts.length - 2] ?? '';
                    ids.push(page.questions[name].questionId);
                }
                visit(node.children);
            }
        }
    }
    visit(parsed.nodes);
    return ids;
}

describe('learning-question data', () => {
    it('uses unique, prefixed question IDs', () => {
        const ids = definitions.map(q => q.questionId);
        expect(new Set(ids).size).toBe(ids.length);
        for (const page of PAGES) {
            for (const q of Object.values(page.questions)) expect(q.questionId.startsWith(page.directory + '-')).toBe(true);
        }
    });

    it('shows every defined question exactly once in a template', () => {
        const templateIds = PAGES.flatMap(templateQuestionIds);
        expect(new Set(templateIds).size).toBe(templateIds.length);
        expect([...templateIds].sort()).toEqual(definitions.map(q => q.questionId).sort());
    });

    it('shows every content string exactly once, and none that is missing', () => {
        for (const page of PAGES) {
            const shown = [...template(page.directory).matchAll(/html\['(\w+)'\]/g)].map(m => m[1]);
            expect(shown.sort()).toEqual(Object.keys(page.content).sort());
        }
    });

    it('links only to glossary terms that exist, and uses every term', () => {
        const linked = PAGES.flatMap(p => Object.values(p.content)).flatMap(s => [...s.matchAll(/data-glossary="([^"]+)"/g)].map(m => m[1]));
        expect([...new Set(linked)].sort()).toEqual(GLOSSARY_TERMS.map(t => t.slug).sort());
    });

    it.each([['f2-slope', 'sim-slope'], ['f3-several', 'sim-scatter'], ['f4-powers', 'sim-budget']])(
        '%s asks for the prediction before %s shows the answer', (directory, sim) => {
            const html = template(directory);
            expect(html.split(`presetId="${sim}"`)).toHaveLength(2);
            expect(html.indexOf('q.question1.questionId')).toBeLessThan(html.indexOf(`presetId="${sim}"`));
        });

    it.each(choiceQuestions)('$questionId has a nontrivial, valid answer set and formal feedback', question => {
        const correct = 'correctAnswers' in question ? question.correctAnswers : [question.correctAnswer];
        expect(correct.length).toBeGreaterThan(0);
        expect(correct.length).toBeLessThan(question.options.length);
        expect(new Set(correct).size).toBe(correct.length);
        expect(correct.every(value => question.options.some(option => option.value === value))).toBe(true);
        expect(question.successMessage).not.toMatch(/Falsche Wahl|Versuchen Sie es nochmals|Völlig richtig|\b(?:du|dein|dich|dir)\b/i);
        if ('correctAnswers' in question) {
            expect(question.incompleteMessage).toBe(question.incorrectMessage);
            expect(question.incorrectMessage).not.toMatch(/fehlt|falsch|richtige Antwort|noch nicht|Mindestens/i);
        } else {
            // single choice: one hint per wrong option
            expect(Object.keys(question.answerFeedback ?? {}).sort()).toEqual(
                question.options.map(o => o.value).filter(v => v !== question.correctAnswer).sort()
            );
        }
    });

    it.each(multipleChoiceQuestions)('$questionId has a short hint for every answer option', question => {
        expect(Object.keys(question.answerFeedback ?? {}).sort()).toEqual(
            question.options.map(option => option.value).sort()
        );
        for (const hint of Object.values(question.answerFeedback ?? {})) {
            for (const block of Array.isArray(hint) ? hint : [hint]) {
                const message = typeof block === 'string' ? block : block.message;
                expect(message.trim()).not.toBe('');
                expect(message.length).toBeLessThan(650);
                expect(message).not.toMatch(/\b(?:richtig|falsch|korrekt)\b/i);
                expect(message).not.toMatch(/\bAntwort(?:möglichkeit)?\s*\d+/i);
            }
        }
    });

    it.each(multipleChoiceQuestions)(
        '$questionId composes every possible selection without repetition, omissions or untriggered concepts',
        question => {
            const concepts = new Map<string, AdaptiveAnswerHint>();
            const byAnswer = new Map<string, AdaptiveAnswerHint[]>();
            for (const [answer, feedback] of Object.entries(question.answerFeedback!)) {
                const hints = (Array.isArray(feedback) ? feedback : [feedback]).map(h =>
                    typeof h === 'string' ? { message: h } : h);
                byAnswer.set(answer, hints);
                for (const hint of hints) {
                    const id = hint.conceptId ?? hint.message;
                    if (concepts.has(id)) expect(hint).toEqual(concepts.get(id));
                    concepts.set(id, hint);
                }
            }
            for (let mask = 0; mask < 2 ** question.options.length; mask++) {
                const selected = question.options.filter((_, i) => mask & (1 << i)).map(o => o.value);
                const mismatches = question.options.filter(o =>
                    selected.includes(o.value) !== question.correctAnswers.includes(o.value));
                const correct = mismatches.length === 0;
                const message = buildSelectionErrorMessage(selected, question.correctAnswers,
                    correct ? question.successMessage! : question.incorrectMessage!, question.answerFeedback);
                if (!selected.length) {
                    expect(message).toBe('Bitte wählen Sie mindestens eine Antwort aus.');
                    continue;
                }
                if (correct) {
                    expect(message).toBe(`Anzahl der Fehler: 0.<br><br>${question.successMessage}`);
                    continue;
                }
                const triggered = new Set(mismatches.flatMap(o => byAnswer.get(o.value)!)
                    .map(h => h.conceptId ?? h.message));
                const ordered = [...triggered].map(id => concepts.get(id)!)
                    .sort((left, right) => (left.order ?? 0) - (right.order ?? 0));
                let lastPosition = -1;
                for (const hint of ordered) {
                    const position = message.indexOf(hint.message);
                    expect(position).toBeGreaterThan(lastPosition);
                    lastPosition = position;
                }
                expect(message.split('<br><br>').length - 1).toBeLessThanOrEqual(3);
                expect(message).not.toMatch(/answer\d|Antwort(?:möglichkeit)?\s*\d+/i);
                for (const [id, hint] of concepts) {
                    if (triggered.has(id)) expect(message.split(hint.message)).toHaveLength(2);
                    else expect(message).not.toContain(hint.message);
                }
                expect(message).toContain(`Anzahl der Fehler: ${mismatches.length}.`);
            }
        }
    );

    it.each(numericQuestions)('$questionId tells its slips from the answer and from each other', question => {
        expect(question.reference).not.toBe(0);
        expect(question.tolerance).toBeGreaterThan(0);
        expect(question.unitText).not.toMatch(/[<>$]/);
        const slips = question.slipHints ?? [];
        for (const slip of slips) {
            expect(judgeNumber(slip.factor * question.reference, question.reference, question.tolerance)).toBe('incorrect');
            expect(slipHint(slip.factor * question.reference, question.reference, slips)).toBe(slip.message);
            expect(slip.message).not.toMatch(/\b(?:richtig|falsch|korrekt)\b/i);
        }
    });

    it.each(PAGES)('$directory has valid formulas in its texts', page => {
        for (const text of Object.values(page.content)) {
            expect((text.match(/\$/g) ?? []).length % 2).toBe(0);
            for (const match of text.matchAll(/\$\$([\s\S]*?)\$\$|\$([^$]+?)\$/g)) {
                expect(() => katex.renderToString(match[1] ?? match[2], { throwOnError: true })).not.toThrow();
            }
        }
    });

    it.each(definitions)('$questionId contains valid mathematical expressions', question => {
        function check(value: unknown): void {
            if (typeof value === 'string') {
                for (const match of value.matchAll(/\$\$([\s\S]*?)\$\$|\$([^$\n]+?)\$/g)) {
                    expect(() => katex.renderToString(match[1] ?? match[2], { throwOnError: true })).not.toThrow();
                }
            } else if (Array.isArray(value)) value.forEach(check);
            else if (value && typeof value === 'object') Object.values(value).forEach(check);
        }
        check(question);
    });
});

describe('all single-choice learning questions in the rendered component', () => {
    let fixture: ComponentFixture<SingleChoice> | undefined;
    const tracking = { getQuestionResult: vi.fn(), trackQuestionResult: vi.fn() };
    beforeEach(async () => {
        tracking.getQuestionResult.mockReturnValue(undefined);
        tracking.trackQuestionResult.mockClear();
        await TestBed.configureTestingModule({
            imports: [SingleChoice], providers: [{ provide: ResultsTracking, useValue: tracking }]
        }).compileComponents();
        vi.useFakeTimers();
    });
    afterEach(() => {
        fixture?.destroy();
        vi.clearAllTimers();
        vi.useRealTimers();
    });
    it.each(definitions.filter((q): q is SingleChoiceQuestion => 'correctAnswer' in q))(
        '$questionId handles empty, every wrong option, success and success locking', question => {
            fixture = TestBed.createComponent(SingleChoice);
            for (const [name, value] of Object.entries(question)) fixture.componentRef.setInput(name, value);
            fixture.detectChanges();
            const component = fixture.componentInstance;
            const displayed = () => {
                fixture!.changeDetectorRef.markForCheck();
                fixture!.detectChanges();
                return fixture!.nativeElement.querySelector('.evaluation-result').textContent.trim();
            };
            component.evaluateAnswer();
            expect(component.resultMessage.toString()).toContain('Bitte wählen Sie eine Antwort aus.');
            for (const option of question.options.filter(o => o.value !== question.correctAnswer)) {
                const radio = [...fixture.nativeElement.querySelectorAll('input')].find(input => input.value === option.value)!;
                radio.click();
                component.evaluateAnswer();
                expect(component.isCorrect).toBe(false);
                expect(displayed()).toBe(question.answerFeedback![option.value]);
            }
            const correct = [...fixture.nativeElement.querySelectorAll('input')].find(input => input.value === question.correctAnswer)!;
            correct.click();
            component.evaluateAnswer();
            expect(component.isCorrect).toBe(true);
            expect(displayed()).toBe(question.successMessage);
            const count = tracking.trackQuestionResult.mock.calls.length;
            component.evaluateAnswer();
            expect(tracking.trackQuestionResult).toHaveBeenCalledTimes(count);
        }
    );
});
