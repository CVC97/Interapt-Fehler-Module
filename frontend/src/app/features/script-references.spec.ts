/// <reference types="node" />
// The script is renumbered from edition to edition, so nothing a student reads names an equation, figure, footnote or
// section number: it shows the formula or names the thing.
// This unit's exception: the line „Im Skript“ of a glossary entry, which names the edition. The same check stands in Gas, Diffusion, Trägheitsmoment and Fehlerfortpflanzung.
import { describe, expect, it } from 'vitest';
import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const NUMBER = /(?:Gl\.|Gln\.|Gleichung(?:en)?|Bild|Abb\.|Abbildung|Tab\.|Tabelle|Abschnitt)\s*\(?(?:[IVX]+|\d+)\.\d|\(\d+\.\d{1,2}\)|Fußnote \d/;
const ROOT = join(process.cwd(), 'src');
// a figure's labels, without the coordinates in its tags
const svgText = (file: string) => readFileSync(join(ROOT, file), 'utf8').replace(/<[^>]+>/g, '\n');

describe('references to the script', () => {
    const files = (readdirSync(ROOT, { recursive: true }) as string[]).filter(f => /\.(?:ts|html|svg)$/.test(f) && !f.endsWith('.spec.ts'));

    it('finds the numbers it looks for', () => {
        for (const s of ['Gl. 6.15', 'Gl. I.27', 'Bild 8.2b', 'die Formel (6.16)', 'Abschnitt I.7.2', 'Fußnote 2']) expect(s).toMatch(NUMBER);
    });

    it('stand in no text, question, label, figure or glossary entry', () => {
        expect(files.length).toBeGreaterThan(20);
        const found = files.flatMap(file => (file.endsWith('.svg') ? svgText(file) : readFileSync(join(ROOT, file), 'utf8'))
            .replace(/\/\*[\s\S]*?\*\//g, '')               // comments may name them
            .split('\n')
            .map(line => line.replace(/(^|\s)\/\/.*$/, ''))
            .filter(line => NUMBER.test(line) && !line.includes('override readonly script ='))
            .map(line => `${file}: ${line.trim()}`));
        expect(found).toEqual([]);
    });
});
