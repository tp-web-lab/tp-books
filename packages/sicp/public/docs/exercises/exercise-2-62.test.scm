; SICP Exercise 2.62
; Behavioral checks, not a proof of correctness or complexity.
; Implement the procedures used below; run-exercise is the example's entry point.
; These tests never load the proposed solution.

(test-begin "SICP Exercise 2.62")
(test-equal "Demonstration result" '(1 2 3 4 5) (run-exercise))
(test-equal "Empty union" '()
  (union-ordered '() '()))
(test-end "SICP Exercise 2.62")
