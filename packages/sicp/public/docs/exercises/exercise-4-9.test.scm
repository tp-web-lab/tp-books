; SICP Exercise 4.9
; Behavioral checks, not a proof of correctness or complexity.
; Implement the procedures used below; run-exercise is the example's entry point.
; These tests never load the proposed solution.

(test-begin "SICP Exercise 4.9")
(test-equal "Program scenario" "5" tp-test-program-output)
(test-equal "Zero iterations" '0
  (eval '(begin (define x 0) (while false (set! x 9)) x) (setup-environment)))
(test-equal "Multiple loop body expressions" '6
  (eval '(begin (define x 0) (define y 0) (while (< x 3) (set! y (+ y 2)) (set! x (+ x 1))) y) (setup-environment)))
(test-end "SICP Exercise 4.9")
