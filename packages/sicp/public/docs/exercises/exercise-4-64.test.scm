; SICP Exercise 4.64
; Behavioral checks, not a proof of correctness or complexity.
; Implement the procedures used below; run-exercise is the example's entry point.
; These tests never load the proposed solution.

(test-begin "SICP Exercise 4.64")
(test-equal "Program scenario" "((grandson Cain Irad))" tp-test-program-output)
(test-equal "Known second generation" '((grandson Adam Enoch))
  (answers '(grandson Adam ?x)))
(test-equal "Unknown ancestor" '()
  (answers '(grandson Nobody ?x)))
(test-end "SICP Exercise 4.64")
