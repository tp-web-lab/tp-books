; SICP Exercise 1.43
; Behavioral checks, not a proof of correctness or complexity.
; Implement the procedures used below; run-exercise is the example's entry point.
; These tests never load the proposed solution.

(test-begin "SICP Exercise 1.43")
(test-equal "Demonstration result" '625 (run-exercise))
(test-equal "One application" '5
  ((repeated (lambda (x) (+ x 2)) 1) 3))
(test-equal "Three applications" '9
  ((repeated (lambda (x) (+ x 2)) 3) 3))
(test-end "SICP Exercise 1.43")
