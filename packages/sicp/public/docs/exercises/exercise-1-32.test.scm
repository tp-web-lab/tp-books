; SICP Exercise 1.32
; Behavioral checks, not a proof of correctness or complexity.
; Implement the procedures used below; run-exercise is the example's entry point.
; These tests never load the proposed solution.

(test-begin "SICP Exercise 1.32")
(test-equal "Demonstration result" '(55 120) (run-exercise))
(test-equal "Empty fold" '0
  (accumulate + 0 identity 5 inc 1))
(test-equal "Iterative empty fold" '1
  (accumulate-iter * 1 identity 5 inc 1))
(test-end "SICP Exercise 1.32")
