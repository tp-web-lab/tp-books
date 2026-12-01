; SICP Exercise 1.16
; Behavioral checks, not a proof of correctness or complexity.
; Implement the procedures used below; run-exercise is the example's entry point.
; These tests never load the proposed solution.

(test-begin "SICP Exercise 1.16")
(test-equal "Demonstration result" '(1024 1) (run-exercise))
(test-equal "Zero exponent" '1
  (fast-expt 0 0))
(test-equal "Negative base" '-27
  (fast-expt -3 3))
(test-equal "Even exponent" '64
  (fast-expt -2 6))
(test-end "SICP Exercise 1.16")
