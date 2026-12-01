; SICP Exercise 4.70
; Behavioral checks, not a proof of correctness or complexity.
; Implement the procedures used below; run-exercise is the example's entry point.
; These tests never load the proposed solution.

(test-begin "SICP Exercise 4.70")
(test-equal "Program scenario" "(((great grandson) Adam Irad))" tp-test-program-output)
(test-equal "Short relation" '(((grandson) Adam Enoch))
  (answers '((grandson) Adam ?x)))
(test-equal "Unknown ancestor" '()
  (answers '((great grandson) Nobody ?x)))
(test-end "SICP Exercise 4.70")
