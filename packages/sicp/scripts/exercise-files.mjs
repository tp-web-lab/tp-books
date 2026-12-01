import {restoreExerciseLabels} from './exercise-numbering.mjs';
import {restoreSectionLabels} from "./section-numbering.mjs";
import {restoreFigureLabels} from "./figure-numbering.mjs";
import {readFileSync} from 'node:fs';
/** Recover original reading content for audits; never include programs or TP solutions in the book-text comparison. */
export function exercisePrompt(markdown){const match=markdown.match(/\nPrompt\n:\n([\s\S]*?)(?=\n(?:Context|Program|Source|Query|Solution)\n:)/);if(!match)throw Error('Missing exercise prompt');return restoreFigureLabels(match[1]).replace(/^    /gm,'').replace(/<!-- tp-exercise-runtime-warning -->[\s\S]*?<!-- \/tp-exercise-runtime-warning -->/g,'').trim().replaceAll('](img_original/', '](docs/img_original/');}
export function expandExerciseSources(text,root){return restoreExerciseLabels(restoreSectionLabels(restoreFigureLabels(text))).replace(/^::: tp-scheme-(?:interpreter|playground)-question \{[^\n]*src="exercises\/(exercise-([\d-]+)\.md)"[^\n]*\}\n:::/gm,(_all,file,number)=>{const n=number.replace('-','.');return `:strong:\`Exercise ${n}.\`{id="sicp-exercise-${number}" title="Exercise ${n}" data-sicp-exercise} ${exercisePrompt(readFileSync(new URL('public/docs/exercises/'+file,root),'utf8'))}`;});}
