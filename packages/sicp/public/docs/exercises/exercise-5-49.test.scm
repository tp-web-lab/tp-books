; SICP Exercise 5.49
; Behavioral checks, not a proof of correctness or complexity.
; Implement the procedures used below; run-exercise is the example's entry point.
; These tests never load the proposed solution.

(test-begin "SICP Exercise 5.49")
(test-equal "Program scenario" "(ok 42 6)" tp-test-program-output)
(test-equal "Empty session" '()
  (compile-session '()))
(test-equal "Several expression results" '(0 3 12)
  (compile-session '(0 (+ 1 2) (* 3 4))))
(test-end "SICP Exercise 5.49")
