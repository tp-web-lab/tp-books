export const executableSolutions = {};
export function solution(number, code, query, expected, options = {}) {
 if (executableSolutions[number]) throw Error('Duplicate solution '+number);
 executableSolutions[number] = {number, code:code.trim(), query, expected, label:'TP proposed solution', ...options};
}
