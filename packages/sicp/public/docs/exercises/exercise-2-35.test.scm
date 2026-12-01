; SICP Exercise 2.35
; Behavioral checks, not a proof of correctness or complexity.
; Implement the procedures used below; run-exercise is the example's entry point.
; These tests never load the proposed solution.

(test-begin "SICP Exercise 2.35")
(test-equal "Demonstration result" '4 (run-exercise))
(test-equal "Empty tree" '0
  (count-leaves (list)))
(test-end "SICP Exercise 2.35")
