; SICP Exercise 2.83
; Behavioral checks, not a proof of correctness or complexity.
; Implement the procedures used below; run-exercise is the example's entry point.
; These tests never load the proposed solution.

(test-begin "SICP Exercise 2.83")
(test-equal "Demonstration result" '((rational 2 1) (real 1/2)) (run-exercise))

(test-end "SICP Exercise 2.83")
