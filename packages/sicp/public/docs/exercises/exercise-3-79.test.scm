; SICP Exercise 3.79
; Behavioral checks, not a proof of correctness or complexity.
; Implement the procedures used below; run-exercise is the example's entry point.
; These tests never load the proposed solution.

(test-begin "SICP Exercise 3.79")
(test-equal "Demonstration result" '(1 1 99/100 97/100) (run-exercise))
(test-equal "Zero acceleration" '(1 2 3)
  (stream-take (solve-2nd (lambda(dy y) 0) 1 2 1/2) 3))
(test-equal "Equilibrium" '(0 0 0)
  (stream-take (solve-2nd (lambda(dy y) (- y)) 0 0 1/10) 3))
(test-end "SICP Exercise 3.79")
