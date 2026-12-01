; SICP Exercise 2.42
; Behavioral checks, not a proof of correctness or complexity.
; Implement the procedures used below; run-exercise is the example's entry point.
; These tests never load the proposed solution.

(test-begin "SICP Exercise 2.42")
(test-equal "Demonstration result" '92 (run-exercise))
(test-equal "One queen" '1
  (length (queens 1)))
(test-equal "No solution for two queens" '0
  (length (queens 2)))
(test-equal "Four queens" '2
  (length (queens 4)))
(test-end "SICP Exercise 2.42")
