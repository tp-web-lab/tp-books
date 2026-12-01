---
math: latexmath
---

Title
: Exercise

Prompt
:
    Alyssa P. Hacker is more interested in:tp-ref:{href="!sicp-index-11e3bf3c242c0984" silent id="index-occ-2666"} generating interesting sentences than in parsing them. She reasons that by simply changing the procedure `parse-word` so that it ignores the "input sentence" and instead always succeeds and generates an appropriate word, we can use the programs we had built for parsing to do generation instead. Implement Alyssa's idea, and show the first half-dozen or so sentences generated.:tp-ref:{href="^4-53"}

Context
: [Original page](../25-4-3-variations-on-a-scheme-nondeterministic-computing.md)

Source
: [Editable project](exercise-4-50.json)

Query
: `(run-exercise)`

Feedback
: exercise-4-50.test.scm

Solution
:
    **TP proposed solution**
    
    Make parse-word choose an element from the requested vocabulary rather than matching the input token. If unrestricted recursive expansions can grow indefinitely, bound sentence length or arrange choices so short finite alternatives are explored fairly. Return the generated parse tree or collect its leaf words.
    
    ```scheme
    ::include{exercise-4-50.solution.scm mode=raw}
    ```
    
    Expected result:
    
    ```text
    6
    ```
