; SICP Exercise 5.14
; Behavioral checks, not a proof of correctness or complexity.
; Implement the procedures used below; run-exercise is the example's entry point.
; These tests never load the proposed solution.

(test-begin "SICP Exercise 5.14")
(test-equal "Program scenario" "((1 (0 0 0)) (6 (4 4 0)) (120 (8 8 0)))" tp-test-program-output)
(test-equal "Factorial two statistics" '(2 (2 2 0))
  (factorial-statistics 2))
(test-equal "Factorial four statistics" '(24 (6 6 0))
  (factorial-statistics 4))
(test-end "SICP Exercise 5.14")
