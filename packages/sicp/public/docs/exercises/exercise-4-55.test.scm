; SICP Exercise 4.55
; Behavioral checks, not a proof of correctness or complexity.
; Implement the procedures used below; run-exercise is the example's entry point.
; These tests never load the proposed solution.

(test-begin "SICP Exercise 4.55")
(test-equal "Program scenario" "(2 3)" tp-test-program-output)
(test-equal "False require rejects branch" '()
  (amb-values '(begin (require false) 7) 20))
(test-equal "True require retains value" '(7)
  (amb-values '(begin (require true) 7) 20))
(test-end "SICP Exercise 4.55")
