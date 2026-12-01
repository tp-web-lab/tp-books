; SICP Exercise 2.27
; Behavioral checks, not a proof of correctness or complexity.
; Implement the procedures used below; run-exercise is the example's entry point.
; These tests never load the proposed solution.

(test-begin "SICP Exercise 2.27")
(test-equal "Demonstration result" '((4 3) (2 1)) (run-exercise))
(test-equal "Empty tree" '()
  (deep-reverse (list)))
(test-equal "Nested singleton" '((7))
  (deep-reverse (list (list 7))))
(test-end "SICP Exercise 2.27")
