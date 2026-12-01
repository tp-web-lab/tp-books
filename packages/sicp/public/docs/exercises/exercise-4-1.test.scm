; SICP Exercise 4.1
; Behavioral checks, not a proof of correctness or complexity.
; Implement the procedures used below; run-exercise is the example's entry point.
; These tests never load the proposed solution.

(test-begin "SICP Exercise 4.1")
(test-equal "Program scenario" "((1 2) (2 1))" tp-test-program-output)
(test-equal "No operands" '()
  (values-left (list) (setup-environment)))
(test-equal "Three operands, both directions" '((1 2 3) (1 2 3))
  (list (values-left '(1 2 3) (setup-environment)) (values-right '(1 2 3) (setup-environment))))
(test-end "SICP Exercise 4.1")
