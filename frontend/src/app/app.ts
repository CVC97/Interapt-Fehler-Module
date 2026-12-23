import { Component, OnInit, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Header } from './shared/header/header';
import { Footer } from './shared/footer/footer';
import { NavBar } from './shared/nav-bar/nav-bar';
import { MarkToolbar } from './shared/mark-toolbar/mark-toolbar';
import { Analytics } from './core/services/analytics';
import { DataExport } from './core/services/data-export';



@Component({
    selector: 'app-root',
    imports: [RouterOutlet, Header, Footer, NavBar, MarkToolbar],
    templateUrl: './app.html',
    styleUrl: './app.css'
})
export class App implements OnInit {
    protected readonly title = signal('interapt-fehler-module');

    constructor(
        private _analytics: Analytics,
        private dataExport: DataExport
    ) {}

    // Fetches earlier answers and marks. The modules also resume at the last page; here the start page stays, since
    // students come back for one formula and choose its page there (design_notes.md, section 2).
    ngOnInit() {
        this.dataExport.loadProgress();
    }
}
