; SICP Exercise 1.29
; Behavioral checks, not a proof of correctness or complexity.
; Implement the procedures used below; run-exercise is the example's entry point.
; These tests never load the proposed solution.

(test-begin "SICP Exercise 1.29")
(test-equal "Demonstration result" '1/4 (run-exercise))
(test-equal "Constant integral" '6
  (simpson (lambda (x) 3) 0 2 10))
(test-equal "Linear integral" '2
  (simpson (lambda (x) x) 0 2 10))
(test-end "SICP Exercise 1.29")
