; SICP Exercise 5.12
; Behavioral checks, not a proof of correctness or complexity.
; Implement the procedures used below; run-exercise is the example's entry point.
; These tests never load the proposed solution.

(test-begin "SICP Exercise 5.12")
(test-equal "Program scenario" "((continue) (x))" tp-test-program-output)
(test-equal "No stack registers" '()
  (cdr (assq 'stack-registers ((make-instrumented-machine arithmetic-operations '((assign x (const 3)))) 'analysis))))
(test-equal "Stack registers deduplicated" '(x)
  (cdr (assq 'stack-registers ((make-instrumented-machine arithmetic-operations '((save x) (save x) (restore x) (restore x))) 'analysis))))
(test-end "SICP Exercise 5.12")
