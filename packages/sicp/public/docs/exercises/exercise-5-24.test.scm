; SICP Exercise 5.24
; Behavioral checks, not a proof of correctness or complexity.
; Implement the procedures used below; run-exercise is the example's entry point.
; These tests never load the proposed solution.

(test-begin "SICP Exercise 5.24")
(test-equal "Program scenario" "42" tp-test-program-output)
(test-equal "Empty cond" '#f
  (interpreted-value '(cond)))
(test-equal "Else body has multiple expressions" '3
  (interpreted-value '(cond (false 1) (else 2 3))))
(test-end "SICP Exercise 5.24")
