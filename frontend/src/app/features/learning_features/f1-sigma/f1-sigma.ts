import { Component } from '@angular/core';
import { QuestionBlock } from '../../../shared/evaluation/question-block/question-block';
import { LearningPage } from '../learning-page';
import * as content from './f1-sigma-content';
import * as questions from './f1-sigma-questions';

@Component({
    selector: 'app-f1-sigma',
    imports: [QuestionBlock],
    templateUrl: './f1-sigma.html',
    styleUrl: '../learning-page.css',
})
export class F1Sigma extends LearningPage {
    readonly moduleId = 'f1-sigma-module';
    readonly back = { route: '/', label: 'Zur Startseite' };
    readonly forward = { route: '/learning/f2-slope', label: 'Weiter' };
    protected readonly content = content;
    readonly q = questions;
}
