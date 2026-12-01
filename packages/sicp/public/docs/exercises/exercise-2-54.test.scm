; SICP Exercise 2.54
; Behavioral checks, not a proof of correctness or complexity.
; Implement the procedures used below; run-exercise is the example's entry point.
; These tests never load the proposed solution.

(test-begin "SICP Exercise 2.54")
(test-equal "Demonstration result" '(#t #f) (run-exercise))
(test-equal "Empty lists" '#t
  (symbol-list-equal? '() '()))
(test-equal "Different lengths" '#f
  (symbol-list-equal? '(a) '(a b)))
(test-end "SICP Exercise 2.54")
