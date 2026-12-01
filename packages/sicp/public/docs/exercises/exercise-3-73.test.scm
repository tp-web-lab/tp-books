; SICP Exercise 3.73
; Behavioral checks, not a proof of correctness or complexity.
; Implement the procedures used below; run-exercise is the example's entry point.
; These tests never load the proposed solution.

(test-begin "SICP Exercise 3.73")
(test-equal "Demonstration result" '(5 11/2 6) (run-exercise))
(test-equal "Zero current preserves voltage" '(7 7 7)
  (stream-take ((RC 5 1 1/2) (scale-stream ones 0) 7) 3))
(test-equal "Zero resistance integrates current" '(1 3/2 2)
  (stream-take ((RC 0 2 1) ones 1) 3))
(test-end "SICP Exercise 3.73")
