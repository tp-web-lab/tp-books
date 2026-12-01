; SICP Exercise 4.45
; Behavioral checks, not a proof of correctness or complexity.
; Implement the procedures used below; run-exercise is the example's entry point.
; These tests never load the proposed solution.

(test-begin "SICP Exercise 4.45")
(test-equal "Program scenario" "((3 1 4 2) (2 4 1 3))" tp-test-program-output)
(test-equal "Empty board" '(())
  (amb-values '(queens 0) 20))
(test-equal "One queen" '((1))
  (amb-values '(queens 1) 20))
(test-equal "Two queens have no solution" '()
  (amb-values '(queens 2) 20))
(test-end "SICP Exercise 4.45")
