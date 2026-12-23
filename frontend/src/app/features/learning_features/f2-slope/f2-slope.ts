import { Component } from '@angular/core';
import { QuestionBlock } from '../../../shared/evaluation/question-block/question-block';
import { ErrorSim } from '../../../shared/error-sim/error-sim';
import { LearningPage } from '../learning-page';
import * as content from './f2-slope-content';
import * as questions from './f2-slope-questions';

@Component({
    selector: 'app-f2-slope',
    imports: [QuestionBlock, ErrorSim],
    templateUrl: './f2-slope.html',
    styleUrl: '../learning-page.css',
})
export class F2Slope extends LearningPage {
    readonly moduleId = 'f2-slope-module';
    readonly back = { route: '/learning/f1-sigma', label: 'Zurück' };
    readonly forward = { route: '/learning/f3-several', label: 'Weiter' };
    protected readonly content = content;
    readonly q = questions;
}
