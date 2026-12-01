; SICP Exercise 3.54
; Behavioral checks, not a proof of correctness or complexity.
; Implement the procedures used below; run-exercise is the example's entry point.
; These tests never load the proposed solution.

(test-begin "SICP Exercise 3.54")
(test-equal "Demonstration result" '(1 2 6 24 120 720) (run-exercise))
(test-equal "Zero requested values" '()
  (stream-take factorials 0))
(test-equal "Seventh factorial" '5040
  (stream-ref factorials 6))
(test-end "SICP Exercise 3.54")
