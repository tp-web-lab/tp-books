; SICP Exercise 3.60
; Behavioral checks, not a proof of correctness or complexity.
; Implement the procedures used below; run-exercise is the example's entry point.
; These tests never load the proposed solution.

(test-begin "SICP Exercise 3.60")
(test-equal "Demonstration result" '(1 0 0 0 0 0) (run-exercise))
(test-equal "Geometric series product" '(1 2 3 4)
  (stream-take (mul-series ones ones) 4))
(test-equal "Product constant term" '0
  (stream-car (mul-series sine-series exp-series)))
(test-end "SICP Exercise 3.60")
