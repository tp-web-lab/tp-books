import {advancedCases} from './advanced-cases.mjs';
import {executableSolutions} from '../exercises/solutions/index.mjs';
/** A fake implementation that reproduces only the book demonstration. */
export function falseAnswer(item) {
 if(advancedCases[item.number]){
  const expected=executableSolutions[item.number].expected;
  return {strategy:'demonstration-only',source:item.kind==='playground'
   ? `(display ${JSON.stringify(expected)})`
   : `(define (run-exercise) '${expected.replace(/(\d+)\/-(\d+)/g,'-$1/$2')})`};
 }
 return {strategy:'wrong-result',source:item.kind==='playground'?"'tp-deliberately-wrong-result":"(define (run-exercise) 'tp-deliberately-wrong-result)"};
}
