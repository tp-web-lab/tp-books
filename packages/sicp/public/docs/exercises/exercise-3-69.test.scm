; SICP Exercise 3.69
; Behavioral checks, not a proof of correctness or complexity.
; Implement the procedures used below; run-exercise is the example's entry point.
; These tests never load the proposed solution.

(test-begin "SICP Exercise 3.69")
(test-equal "Demonstration result" '((3 4 5)) (run-exercise))
(test-equal "Triple enumeration first element" '(1 1 1)
  (stream-car (triples integers integers integers)))
(test-equal "Shifted triple input" '(2 3 4)
  (stream-car (triples (integers-from 2) (integers-from 3) (integers-from 4))))
(test-end "SICP Exercise 3.69")
