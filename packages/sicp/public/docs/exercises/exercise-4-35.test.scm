; SICP Exercise 4.35
; Behavioral checks, not a proof of correctness or complexity.
; Implement the procedures used below; run-exercise is the example's entry point.
; These tests never load the proposed solution.

(test-begin "SICP Exercise 4.35")
(test-equal "Program scenario" "(1 2 3 4 …)" tp-test-program-output)
(test-equal "Zero preview limit" '(…)
  (lazy-preview (integers-from 10) 0))
(test-equal "Finite preview stops at end" '(9)
  (lazy-preview (lazy-pair 9 '()) 4))
(test-end "SICP Exercise 4.35")
