; SICP Exercise 5.2
; Behavioral checks, not a proof of correctness or complexity.
; Implement the procedures used below; run-exercise is the example's entry point.
; These tests never load the proposed solution.

(test-begin "SICP Exercise 5.2")
(test-equal "Program scenario" "120" tp-test-program-output)
(test-equal "Factorial zero" '1
  (begin (m 'set 'n 0) (m 'start) (m 'get 'product)))
(test-equal "Factorial three" '6
  (begin (m 'set 'n 3) (m 'start) (m 'get 'product)))
(test-end "SICP Exercise 5.2")
