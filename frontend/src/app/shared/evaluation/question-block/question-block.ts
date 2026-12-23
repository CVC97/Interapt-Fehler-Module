import { Component, Input } from '@angular/core';
import { SingleChoice } from '../single-choice/single-choice';
import { MultipleChoice } from '../multiple-choice/multiple-choice';
import { Numeric } from '../numeric/numeric';
import { AnyQuestion, MultipleChoiceQuestion, NumericQuestion, SingleChoiceQuestion } from '../question.types';



// One question from its definition: picks the component by the definition's shape, so a page's template needs one line
// per question. [questionId] is bound explicitly, so the question checks (learning-question-feedback.spec) find every
// question in the templates.
@Component({
    selector: 'app-question',
    standalone: true,
    imports: [SingleChoice, MultipleChoice, Numeric],
    templateUrl: './question-block.html',
})
export class QuestionBlock {
    @Input({ required: true }) questionId!: string;
    @Input({ required: true }) def!: AnyQuestion;

    get single(): SingleChoiceQuestion | null { return 'correctAnswer' in this.def ? this.def : null; }
    get multiple(): MultipleChoiceQuestion | null { return 'correctAnswers' in this.def ? this.def : null; }
    get numeric(): NumericQuestion | null { return 'tolerance' in this.def ? this.def : null; }
}
