; SICP Exercise 2.39
; Behavioral checks, not a proof of correctness or complexity.
; Implement the procedures used below; run-exercise is the example's entry point.
; These tests never load the proposed solution.

(test-begin "SICP Exercise 2.39")
(test-equal "Demonstration result" '((3 2 1) (3 2 1)) (run-exercise))
(test-equal "Empty reversals" '(() ())
  (list (reverse-right (list)) (reverse-left (list))))
(test-end "SICP Exercise 2.39")
