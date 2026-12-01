---
math: latexmath
---

Title
: Exercise

Prompt
:
    Design and carry out some experiments to compare the speed of the original metacircular evaluator with the version in this section. Use your results to estimate the fraction of time that is spent in analysis versus execution for various procedures.

Context
: [Original page](../23-4-1-the-metacircular-evaluator.md)

Source
: [Editable project](exercise-4-25.json)

Query
: `(run-exercise)`

Feedback
: exercise-4-25.test.scm

Solution
:
    **TP proposed solution**
    
    Instrument the analyzer and executor separately and evaluate programs with varying repetition counts. Analyze each expression once and reuse its execution procedure for repeated runs. Fit total time as analysis-cost + repetitions*execution-cost and compare with repetitions*ordinary-evaluation-cost. Use sufficiently large batches and report measurements from the actual browser rather than claiming portable timing constants.
    
    ```scheme
    ::include{exercise-4-25.solution.scm mode=raw}
    ```
    
    Expected result:
    
    ```text
    #t
    ```
