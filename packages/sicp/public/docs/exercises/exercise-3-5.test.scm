; SICP Exercise 3.5
; Behavioral checks, not a proof of correctness or complexity.
; Implement the procedures used below; run-exercise is the example's entry point.
; These tests never load the proposed solution.

(test-begin "SICP Exercise 3.5")
(test-equal "Demonstration result" '#t (run-exercise))
(test-equal "Always true predicate gives rectangle area" '6
  (estimate-integral (lambda(x y) #t) 0 2 0 3 3))
(test-equal "Always false predicate gives zero" '0
  (estimate-integral (lambda(x y) #f) 0 2 0 3 3))
(test-end "SICP Exercise 3.5")
