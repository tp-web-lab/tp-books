; SICP Exercise 2.17
; Behavioral checks, not a proof of correctness or complexity.
; Implement the procedures used below; run-exercise is the example's entry point.
; These tests never load the proposed solution.

(test-begin "SICP Exercise 2.17")
(test-equal "Demonstration result" '(34) (run-exercise))
(test-equal "Singleton" '(9)
  (last-pair (list 9)))
(test-end "SICP Exercise 2.17")
