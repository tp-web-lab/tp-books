; SICP Exercise 2.18
; Behavioral checks, not a proof of correctness or complexity.
; Implement the procedures used below; run-exercise is the example's entry point.
; These tests never load the proposed solution.

(test-begin "SICP Exercise 2.18")
(test-equal "Demonstration result" '(25 16 9 4 1) (run-exercise))
(test-equal "Empty list" '()
  (reverse-list (list)))
(test-equal "Singleton" '(7)
  (reverse-list (list 7)))
(test-end "SICP Exercise 2.18")
