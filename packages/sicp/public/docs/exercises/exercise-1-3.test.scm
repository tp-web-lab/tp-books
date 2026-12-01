; SICP Exercise 1.3
; Behavioral checks, not a proof of correctness or complexity.
; Implement the procedures used below; run-exercise is the example's entry point.
; These tests never load the proposed solution.

(test-begin "SICP Exercise 1.3")
(test-equal "Demonstration result" '(13 5 8) (run-exercise))
(test-equal "Tied maxima" '32
  (sum-two-largest 4 4 1))
(test-equal "All equal" '8
  (sum-two-largest 2 2 2))
(test-equal "Negative order" '13
  (sum-two-largest -10 -2 -3))
(test-equal "Argument permutation" '13
  (sum-two-largest 3 1 2))
(test-end "SICP Exercise 1.3")
