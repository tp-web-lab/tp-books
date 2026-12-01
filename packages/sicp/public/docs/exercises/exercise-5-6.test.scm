; SICP Exercise 5.6
; Behavioral checks, not a proof of correctness or complexity.
; Implement the procedures used below; run-exercise is the example's entry point.
; These tests never load the proposed solution.

(test-begin "SICP Exercise 5.6")
(test-equal "Program scenario" "21" tp-test-program-output)
(test-equal "Fibonacci zero" '0
  (begin (m 'set 'n 0) (m 'start) (m 'get 'val)))
(test-equal "Fibonacci one" '1
  (begin (m 'set 'n 1) (m 'start) (m 'get 'val)))
(test-equal "Fibonacci four" '3
  (begin (m 'set 'n 4) (m 'start) (m 'get 'val)))
(test-end "SICP Exercise 5.6")
