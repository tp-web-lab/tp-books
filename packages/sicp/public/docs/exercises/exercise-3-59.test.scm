; SICP Exercise 3.59
; Behavioral checks, not a proof of correctness or complexity.
; Implement the procedures used below; run-exercise is the example's entry point.
; These tests never load the proposed solution.

(test-begin "SICP Exercise 3.59")
(test-equal "Demonstration result" '((0 1 0 -1/6 0) (1 0 -1/2 0 1/24)) (run-exercise))
(test-equal "Exponential coefficients" '(1 1 1/2 1/6)
  (stream-take exp-series 4))
(test-equal "Integrate constant stream" '(1 1/2 1/3)
  (stream-take (integrate-series ones) 3))
(test-end "SICP Exercise 3.59")
