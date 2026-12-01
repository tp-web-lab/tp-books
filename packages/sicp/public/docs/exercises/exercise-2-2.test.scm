; SICP Exercise 2.2
; Behavioral checks, not a proof of correctness or complexity.
; Implement the procedures used below; run-exercise is the example's entry point.
; These tests never load the proposed solution.

(test-begin "SICP Exercise 2.2")
(test-equal "Demonstration result" '(2 . 4) (run-exercise))
(test-equal "Negative coordinates" '(-1 . 2)
  (midpoint-segment (make-segment (make-point -4 -2) (make-point 2 6))))
(test-end "SICP Exercise 2.2")
