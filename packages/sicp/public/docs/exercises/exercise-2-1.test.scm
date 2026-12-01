; SICP Exercise 2.1
; Behavioral checks, not a proof of correctness or complexity.
; Implement the procedures used below; run-exercise is the example's entry point.
; These tests never load the proposed solution.

(test-begin "SICP Exercise 2.1")
(test-equal "Demonstration result" '((-1 . 2) (1 . 2) (0 . 1)) (run-exercise))
(test-equal "Sign normalization" '(-3 . 4)
  (make-rat -6 8))
(test-equal "Zero numerator" '(0 . 1)
  (make-rat 0 3))
(test-end "SICP Exercise 2.1")
