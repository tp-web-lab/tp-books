; SICP Exercise 2.21
; Behavioral checks, not a proof of correctness or complexity.
; Implement the procedures used below; run-exercise is the example's entry point.
; These tests never load the proposed solution.

(test-begin "SICP Exercise 2.21")
(test-equal "Demonstration result" '((1 4 9) (1 4 9)) (run-exercise))
(test-equal "Empty list" '()
  (square-list (list)))
(test-equal "Negative inputs" '(4 0 9)
  (square-list-map (list -2 0 3)))
(test-end "SICP Exercise 2.21")
