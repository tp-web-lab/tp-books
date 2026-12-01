; SICP Exercise 5.38
; Behavioral checks, not a proof of correctness or complexity.
; Implement the procedures used below; run-exercise is the example's entry point.
; These tests never load the proposed solution.

(test-begin "SICP Exercise 5.38")
(test-equal "Program scenario" "35" tp-test-program-output)
(test-equal "Nested open-coded operations" '9
  (compiled-value '(- (* 3 4) (+ 1 2))))
(test-equal "Comparison result" '#t
  (compiled-value '(= (+ 1 2) 3)))
(test-end "SICP Exercise 5.38")
