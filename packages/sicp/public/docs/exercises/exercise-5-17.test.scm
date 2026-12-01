; SICP Exercise 5.17
; Behavioral checks, not a proof of correctness or complexity.
; Implement the procedures used below; run-exercise is the example's entry point.
; These tests never load the proposed solution.

(test-begin "SICP Exercise 5.17")
(test-equal "Program scenario" "first\nsecond\n(assign x (const 1))\n(assign x (op +) (reg x) (const 2))\n3" tp-test-program-output)
(test-equal "Trace does not change state" '3
  (begin (m 'trace #f) (m 'start) (m 'get 'x)))
(test-equal "Repeated execution retains final value" '3
  (begin (m 'start) (m 'get 'x)))
(test-end "SICP Exercise 5.17")
