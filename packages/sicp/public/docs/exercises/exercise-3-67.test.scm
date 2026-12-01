; SICP Exercise 3.67
; Behavioral checks, not a proof of correctness or complexity.
; Implement the procedures used below; run-exercise is the example's entry point.
; These tests never load the proposed solution.

(test-begin "SICP Exercise 3.67")
(test-equal "Demonstration result" '#t (run-exercise))
(test-equal "Different starting indices" '(3 5)
  (stream-car (all-pairs (integers-from 3) (integers-from 5))))
(test-equal "Zero prefix length" '()
  (stream-take (all-pairs integers integers) 0))
(test-end "SICP Exercise 3.67")
