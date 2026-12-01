; SICP Exercise 4.51
; Behavioral checks, not a proof of correctness or complexity.
; Implement the procedures used below; run-exercise is the example's entry point.
; These tests never load the proposed solution.

(test-begin "SICP Exercise 4.51")
(test-equal "Program scenario" "#t" tp-test-program-output)
(test-equal "Empty randomized choice" '()
  (amb-values '(ramb) 20))
(test-equal "Random order retains all choices" '(1 4 9)
  (sort (amb-values '(ramb 4 1 9) 20) <))
(test-end "SICP Exercise 4.51")
