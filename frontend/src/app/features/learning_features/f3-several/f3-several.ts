import { Component } from '@angular/core';
import { QuestionBlock } from '../../../shared/evaluation/question-block/question-block';
import { ErrorSim } from '../../../shared/error-sim/error-sim';
import { LearningPage } from '../learning-page';
import * as content from './f3-several-content';
import * as questions from './f3-several-questions';

@Component({
    selector: 'app-f3-several',
    imports: [QuestionBlock, ErrorSim],
    templateUrl: './f3-several.html',
    styleUrl: '../learning-page.css',
})
export class F3Several extends LearningPage {
    readonly moduleId = 'f3-several-module';
    readonly back = { route: '/learning/f2-slope', label: 'Zurück' };
    readonly forward = { route: '/learning/f4-powers', label: 'Weiter' };
    protected readonly content = content;
    readonly q = questions;
}
