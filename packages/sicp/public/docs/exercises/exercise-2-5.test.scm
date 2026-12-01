; SICP Exercise 2.5
; Behavioral checks, not a proof of correctness or complexity.
; Implement the procedures used below; run-exercise is the example's entry point.
; These tests never load the proposed solution.

(test-begin "SICP Exercise 2.5")
(test-equal "Demonstration result" '(5 7) (run-exercise))
(test-equal "Zero exponents" '(0 0)
  (let ((p (arithmetic-cons 0 0))) (list (arithmetic-car p) (arithmetic-cdr p))))
(test-end "SICP Exercise 2.5")
