; SICP Exercise 1.19
; Behavioral checks, not a proof of correctness or complexity.
; Implement the procedures used below; run-exercise is the example's entry point.
; These tests never load the proposed solution.

(test-begin "SICP Exercise 1.19")
(test-equal "Demonstration result" '(0 55 6765) (run-exercise))
(test-equal "Initial Fibonacci values" '(0 1 1 2 3 5)
  (map fib (list 0 1 2 3 4 5)))
(test-end "SICP Exercise 1.19")
