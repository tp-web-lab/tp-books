; SICP Exercise 2.61
; Behavioral checks, not a proof of correctness or complexity.
; Implement the procedures used below; run-exercise is the example's entry point.
; These tests never load the proposed solution.

(test-begin "SICP Exercise 2.61")
(test-equal "Demonstration result" '(1 2 3 4 5) (run-exercise))
(test-equal "Insert before first" '(0 1 2)
  (adjoin-ordered 0 '(1 2)))
(test-equal "Existing member" '(1 2 3)
  (adjoin-ordered 2 '(1 2 3)))
(test-end "SICP Exercise 2.61")
