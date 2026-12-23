import { TestBed } from '@angular/core/testing';
import { Router } from '@angular/router';
import { vi } from 'vitest';
import { App } from './app';
import { DataExport } from './core/services/data-export';

describe('App', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [App],
    }).compileComponents();
  });

  it('should create the app', () => {
    const fixture = TestBed.createComponent(App);
    const app = fixture.componentInstance;
    expect(app).toBeTruthy();
  });

  it('should render the header title', async () => {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('.header-title')?.textContent?.replace(/­/g, '')).toContain('Fehlerfortpflanzung');
  });

  it('stays on the start page when there is earlier progress (no resuming, unlike the modules)', async () => {
    vi.spyOn(TestBed.inject(DataExport), 'loadProgress').mockResolvedValue('/learning/f3-several');
    const navigate = vi.spyOn(TestBed.inject(Router), 'navigateByUrl');
    TestBed.createComponent(App).componentInstance.ngOnInit();
    await Promise.resolve();
    expect(navigate).not.toHaveBeenCalled();
  });
});
