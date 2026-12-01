; SICP Exercise 1.12
; Behavioral checks, not a proof of correctness or complexity.
; Implement the procedures used below; run-exercise is the example's entry point.
; These tests never load the proposed solution.

(test-begin "SICP Exercise 1.12")
(test-equal "Demonstration result" '(1 4 6 4 1) (run-exercise))
(test-equal "First row" '1
  (pascal 0 0))
(test-equal "Boundary columns" '(1 1)
  (list (pascal 6 0) (pascal 6 6)))
(test-equal "Interior coefficient" '20
  (pascal 6 3))
(test-end "SICP Exercise 1.12")
