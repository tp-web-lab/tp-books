; SICP Exercise 2.59
; Behavioral checks, not a proof of correctness or complexity.
; Implement the procedures used below; run-exercise is the example's entry point.
; These tests never load the proposed solution.

(test-begin "SICP Exercise 2.59")
(test-equal "Demonstration result" '(1 2 3 4) (run-exercise))
(test-equal "Union with empty set" '(1 2 3)
  (sort (union-set '() '(3 1 2)) <))
(test-end "SICP Exercise 2.59")
