---
math: latexmath
---

Title
: Exercise

Prompt
:
    Ben Bitdiddle decides to test the queue implementation described above. He types in the procedures to the Lisp interpreter and proceeds to try them out:
    
    ```scheme
    (define q1 (make-queue))
    ```
    
    ::: tp-scheme {mode="simple" id="example-075" title="Example 75" filename="example-075.scm" src="examples/example-075.scm" tracer query="(run-example)"}
    :::
    
    <details>
    <summary>Expected result in the source</summary>
    
    ```text
    ((a) a)
    ((a b) b)
    ((b) b)
    (() b)
    ```
    
    </details>
    
    "It's all wrong!" he complains. "The interpreter's response shows that the last item is inserted into the queue twice. And when I delete both items, the second `b` is still there, so the queue isn't empty, even though it's supposed to be." Eva Lu Ator suggests that Ben has misunderstood what is happening. "It's not that the items are going into the queue twice," she explains. "It's just that the standard Lisp printer doesn't know how to make sense of the queue representation. If you want to see the queue printed correctly, you'll have to define your own print procedure for queues." Explain what Eva Lu is talking about. In particular, show why Ben's examples produce the printed results that they do. Define a procedure:tp-ref:{href="!sicp-index-3100fe2622dda53c" silent id="index-occ-1766"}`print-queue` that takes a queue as input and prints the sequence of items in the queue.

Context
: [Original page](../19-3-3-modeling-with-mutable-data.md)

Program
:
    ```scheme
    ; Exercise 3.21: write your solution here.
    ; Complete run-exercise with a test of your procedures, or replace the query.
    ; Source excerpts from the exercise (comments, not expected-output code):
    ; (define q1 (make-queue))
    
    (define (run-exercise)
      (error "Exercise 3.21: implement the requested program and a test query."))
    ```

Query
: `(run-exercise)`

Feedback
: exercise-3-21.test.scm

Solution
:
    **TP proposed solution**
    
    The queue object is a pair of pointers, so printing it exposes the rear pointer as well as the front list; stale rear pointers after the final deletion do not invalidate empty-queue?. Define print-queue to display only the list starting at front-ptr. Do not print the queue representation pair itself.
    
    ```scheme
    ::include{exercise-3-21.solution.scm mode=raw}
    ```
    
    Expected result:
    
    ```text
    (b (b))
    ```
