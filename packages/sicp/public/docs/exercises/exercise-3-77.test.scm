; SICP Exercise 3.77
; Behavioral checks, not a proof of correctness or complexity.
; Implement the procedures used below; run-exercise is the example's entry point.
; These tests never load the proposed solution.

(test-begin "SICP Exercise 3.77")
(test-equal "Demonstration result" '(1 11/10 121/100 1331/1000) (run-exercise))
(test-equal "Zero derivative" '(7 7 7)
  (stream-take (solve (lambda(y) 0) 7 1/10) 3))
(test-equal "Constant derivative" '(0 1 2)
  (stream-take (solve (lambda(y) 2) 0 1/2) 3))
(test-end "SICP Exercise 3.77")
