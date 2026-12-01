; SICP Exercise 4.37
; Behavioral checks, not a proof of correctness or complexity.
; Implement the procedures used below; run-exercise is the example's entry point.
; These tests never load the proposed solution.

(test-begin "SICP Exercise 4.37")
(test-equal "Program scenario" "((3 4 5))" tp-test-program-output)
(test-equal "Empty finite choice" '()
  (amb-values '(an-integer-between 3 2) 20))
(test-equal "Two consecutive integers" '(7 8)
  (amb-values '(integer-from 7) 2))
(test-end "SICP Exercise 4.37")
