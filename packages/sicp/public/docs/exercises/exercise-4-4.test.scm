; SICP Exercise 4.4
; Behavioral checks, not a proof of correctness or complexity.
; Implement the procedures used below; run-exercise is the example's entry point.
; These tests never load the proposed solution.

(test-begin "SICP Exercise 4.4")
(test-equal "Program scenario" "(#t #f 2 7)" tp-test-program-output)
(test-equal "And short circuits" '#f
  (eval '(and false (/ 1 0)) (setup-environment)))
(test-equal "Or keeps first truthy value" '0
  (eval '(or 0 (/ 1 0)) (setup-environment)))
(test-end "SICP Exercise 4.4")
