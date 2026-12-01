; SICP Exercise 5.13
; Behavioral checks, not a proof of correctness or complexity.
; Implement the procedures used below; run-exercise is the example's entry point.
; These tests never load the proposed solution.

(test-begin "SICP Exercise 5.13")
(test-equal "Program scenario" "42" tp-test-program-output)
(test-equal "Auto allocation with second register" '7
  (let ((test-machine (make-instrumented-machine arithmetic-operations '((assign y (const 3)) (assign x (op +) (reg y) (const 4)))))) (test-machine 'start) (test-machine 'get 'x)))
(test-equal "Unassigned register" '*unassigned*
  ((make-instrumented-machine arithmetic-operations '()) 'get 'fresh))
(test-end "SICP Exercise 5.13")
