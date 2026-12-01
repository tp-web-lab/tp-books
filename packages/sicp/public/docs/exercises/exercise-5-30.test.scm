; SICP Exercise 5.30
; Behavioral checks, not a proof of correctness or complexity.
; Implement the procedures used below; run-exercise is the example's entry point.
; These tests never load the proposed solution.

(test-begin "SICP Exercise 5.30")
(test-equal "Program scenario" "(evaluation-error 5)" tp-test-program-output)
(test-equal "Another missing variable" 'evaluation-error
  (car (interpreted-value 'another-missing-variable)))
(test-equal "Recovery after error" '12
  (interpreted-value '(* 3 4)))
(test-end "SICP Exercise 5.30")
