; SICP Exercise 4.27
; Behavioral checks, not a proof of correctness or complexity.
; Implement the procedures used below; run-exercise is the example's entry point.
; These tests never load the proposed solution.

(test-begin "SICP Exercise 4.27")
(test-equal "Program scenario" "42" tp-test-program-output)
(test-equal "Unless true skips usual value" '9
  (actual-value '(unless true (/ 1 0) 9) (setup-environment)))
(test-equal "Unless false returns usual value" '0
  (actual-value '(unless false 0 (/ 1 0)) (setup-environment)))
(test-end "SICP Exercise 4.27")
