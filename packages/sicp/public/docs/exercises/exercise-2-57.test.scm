; SICP Exercise 2.57
; Behavioral checks, not a proof of correctness or complexity.
; Implement the procedures used below; run-exercise is the example's entry point.
; These tests never load the proposed solution.

(test-begin "SICP Exercise 2.57")
(test-equal "Demonstration result" '(+ (* x y) (* y (+ x 3))) (run-exercise))

(test-end "SICP Exercise 2.57")
