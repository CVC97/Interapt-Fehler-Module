import { Component } from '@angular/core';
import { QuestionBlock } from '../../../shared/evaluation/question-block/question-block';
import { ErrorSim } from '../../../shared/error-sim/error-sim';
import { LearningPage } from '../learning-page';
import * as content from './f4-powers-content';
import * as questions from './f4-powers-questions';

@Component({
    selector: 'app-f4-powers',
    imports: [QuestionBlock, ErrorSim],
    templateUrl: './f4-powers.html',
    styleUrl: '../learning-page.css',
})
export class F4Powers extends LearningPage {
    readonly moduleId = 'f4-powers-module';
    readonly back = { route: '/learning/f3-several', label: 'Zurück' };
    readonly forward = { route: '/', label: 'Zur Startseite' };
    protected readonly content = content;
    readonly q = questions;
}
