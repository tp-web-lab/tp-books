; SICP Exercise 4.63
; Behavioral checks, not a proof of correctness or complexity.
; Implement the procedures used below; run-exercise is the example's entry point.
; These tests never load the proposed solution.

(test-begin "SICP Exercise 4.63")
(test-equal "Program scenario" "((last-pair (1 2 3) (3)))" tp-test-program-output)
(test-equal "Singleton last pair" '((last-pair (a) (a)))
  (answers '(last-pair (a) ?x)))
(test-equal "Empty list has no last pair" '()
  (answers '(last-pair () ?x)))
(test-end "SICP Exercise 4.63")
