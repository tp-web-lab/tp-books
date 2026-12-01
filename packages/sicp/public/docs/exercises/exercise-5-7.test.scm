; SICP Exercise 5.7
; Behavioral checks, not a proof of correctness or complexity.
; Implement the procedures used below; run-exercise is the example's entry point.
; These tests never load the proposed solution.

(test-begin "SICP Exercise 5.7")
(test-equal "Program scenario" "((32 (10 10 0)) (32 (0 0 0)) (1 (0 0 0)))" tp-test-program-output)
(test-equal "Iterative exponent zero" '(1 (0 0 0))
  (test-expt iterative-expt 0))
(test-equal "Recursive exponent two" '(4 (4 4 0))
  (test-expt recursive-expt 2))
(test-end "SICP Exercise 5.7")
