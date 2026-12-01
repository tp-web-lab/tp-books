; SICP Exercise 2.34
; Behavioral checks, not a proof of correctness or complexity.
; Implement the procedures used below; run-exercise is the example's entry point.
; These tests never load the proposed solution.

(test-begin "SICP Exercise 2.34")
(test-equal "Demonstration result" '79 (run-exercise))
(test-equal "Constant polynomial" '5
  (horner-eval 7 (list 5)))
(test-equal "Zero argument" '5
  (horner-eval 0 (list 5 3 2)))
(test-end "SICP Exercise 2.34")
