; SICP Exercise 2.30
; Behavioral checks, not a proof of correctness or complexity.
; Implement the procedures used below; run-exercise is the example's entry point.
; These tests never load the proposed solution.

(test-begin "SICP Exercise 2.30")
(test-equal "Demonstration result" '(1 (4 (9 16) 25) (36 49)) (run-exercise))
(test-equal "Empty tree" '()
  (square-tree (list)))
(test-end "SICP Exercise 2.30")
