; SICP Exercise 4.2
; Behavioral checks, not a proof of correctness or complexity.
; Implement the procedures used below; run-exercise is the example's entry point.
; These tests never load the proposed solution.

(test-begin "SICP Exercise 4.2")
(test-equal "Program scenario" "7" tp-test-program-output)
(test-equal "Zero-argument call" '0
  (eval '(call +) (setup-environment)))
(test-equal "Nested calls" '12
  (eval '(call * (call + 1 2) 4) (setup-environment)))
(test-end "SICP Exercise 4.2")
