; SICP Exercise 4.36
; Behavioral checks, not a proof of correctness or complexity.
; Implement the procedures used below; run-exercise is the example's entry point.
; These tests never load the proposed solution.

(test-begin "SICP Exercise 4.36")
(test-equal "Program scenario" "((3 4 5))" tp-test-program-output)
(test-equal "No triple in small interval" '()
  (amb-values '(triple 1 2) 20))
(test-equal "Degenerate interval" '()
  (amb-values '(triple 5 5) 20))
(test-end "SICP Exercise 4.36")
