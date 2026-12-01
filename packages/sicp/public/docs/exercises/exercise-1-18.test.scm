; SICP Exercise 1.18
; Behavioral checks, not a proof of correctness or complexity.
; Implement the procedures used below; run-exercise is the example's entry point.
; These tests never load the proposed solution.

(test-begin "SICP Exercise 1.18")
(test-equal "Demonstration result" '(221 -30) (run-exercise))
(test-equal "Zero multiplier" '0
  (fast-mul 9 0))
(test-equal "Negative multiplier" '-21
  (fast-mul 7 -3))
(test-end "SICP Exercise 1.18")
