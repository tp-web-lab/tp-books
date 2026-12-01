; SICP Exercise 2.28
; Behavioral checks, not a proof of correctness or complexity.
; Implement the procedures used below; run-exercise is the example's entry point.
; These tests never load the proposed solution.

(test-begin "SICP Exercise 2.28")
(test-equal "Demonstration result" '(1 2 3 4) (run-exercise))
(test-equal "Empty tree" '()
  (fringe (list)))
(test-equal "Nested empty branches" '(1 2)
  (fringe '(() (1 ()) ((2)) ())))
(test-end "SICP Exercise 2.28")
