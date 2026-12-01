; SICP Exercise 5.15
; Behavioral checks, not a proof of correctness or complexity.
; Implement the procedures used below; run-exercise is the example's entry point.
; These tests never load the proposed solution.

(test-begin "SICP Exercise 5.15")
(test-equal "Program scenario" "(19 0)" tp-test-program-output)
(test-equal "Empty controller count" '0
  (let ((m (make-instrumented-machine arithmetic-operations '()))) (m 'start) (m 'instruction-count)))
(test-equal "Single instruction count" '1
  (let ((m (make-instrumented-machine arithmetic-operations '((assign x (const 1)))))) (m 'start) (m 'instruction-count)))
(test-end "SICP Exercise 5.15")
