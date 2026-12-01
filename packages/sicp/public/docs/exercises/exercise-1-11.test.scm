; SICP Exercise 1.11
; Behavioral checks, not a proof of correctness or complexity.
; Implement the procedures used below; run-exercise is the example's entry point.
; These tests never load the proposed solution.

(test-begin "SICP Exercise 1.11")
(test-equal "Demonstration result" '(335 335) (run-exercise))
(test-equal "Recursive base cases" '(0 1 2 4)
  (map f-rec (list 0 1 2 3)))
(test-equal "Iterative base cases" '(0 1 2 4)
  (map f-iter (list 0 1 2 3)))
(test-end "SICP Exercise 1.11")
