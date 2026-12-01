; SICP Exercise 4.53
; Behavioral checks, not a proof of correctness or complexity.
; Implement the procedures used below; run-exercise is the example's entry point.
; These tests never load the proposed solution.

(test-begin "SICP Exercise 4.53")
(test-equal "Program scenario" "(1 2 done)" tp-test-program-output)
(test-equal "Immediate failure takes fallback" '(9)
  (amb-values '(if-fail (amb) 9) 20))
(test-equal "Success before fallback" '(2 9)
  (amb-values '(if-fail 2 9) 20))
(test-end "SICP Exercise 4.53")
