; SICP Exercise 5.28
; Behavioral checks, not a proof of correctness or complexity.
; Implement the procedures used below; run-exercise is the example's entry point.
; These tests never load the proposed solution.

(test-begin "SICP Exercise 5.28")
(test-equal "Program scenario" "120" tp-test-program-output)
(test-equal "Sequence singleton" '9
  (interpreted-value '(begin 9)))
(test-equal "Sequence result" '3
  (interpreted-value '(begin 1 2 3)))
(test-end "SICP Exercise 5.28")
