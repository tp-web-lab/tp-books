; SICP Exercise 5.19
; Behavioral checks, not a proof of correctness or complexity.
; Implement the procedures used below; run-exercise is the example's entry point.
; These tests never load the proposed solution.

(test-begin "SICP Exercise 5.19")
(test-equal "Program scenario" "(break 1 done 2)" tp-test-program-output)
(test-equal "Breakpoint on first instruction" 'break
  (let ((m (make-instrumented-machine arithmetic-operations '(start (assign x (const 7)))))) (m 'breakpoint 'start 1) (m 'start)))
(test-equal "Proceed after breakpoint" '7
  (let ((m (make-instrumented-machine arithmetic-operations '(start (assign x (const 7)))))) (m 'breakpoint 'start 1) (m 'start) (m 'proceed) (m 'get 'x)))
(test-end "SICP Exercise 5.19")
