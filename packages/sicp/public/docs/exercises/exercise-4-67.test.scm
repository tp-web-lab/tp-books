; SICP Exercise 4.67
; Behavioral checks, not a proof of correctness or complexity.
; Implement the procedures used below; run-exercise is the example's entry point.
; These tests never load the proposed solution.

(test-begin "SICP Exercise 4.67")
(test-equal "Program scenario" "458000" tp-test-program-output)
(test-equal "Empty aggregation" '0
  (salary-total '(salary Nobody ?s)))
(test-equal "One employee" '60000
  (salary-total '(salary (Bitdiddle Ben) ?s)))
(test-end "SICP Exercise 4.67")
