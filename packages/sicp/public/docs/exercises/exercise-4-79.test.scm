; SICP Exercise 4.79
; Behavioral checks, not a proof of correctness or complexity.
; Implement the procedures used below; run-exercise is the example's entry point.
; These tests never load the proposed solution.

(test-begin "SICP Exercise 4.79")
(test-equal "Program scenario" "3" tp-test-program-output)
(test-equal "Unknown fact" '()
  (amb-query '(salary Nobody ?s)))
(test-equal "Exact fact" '1
  (length (amb-query '(salary (Bitdiddle Ben) 60000))))
(test-end "SICP Exercise 4.79")
