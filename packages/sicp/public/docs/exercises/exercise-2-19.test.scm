; SICP Exercise 2.19
; Behavioral checks, not a proof of correctness or complexity.
; Implement the procedures used below; run-exercise is the example's entry point.
; These tests never load the proposed solution.

(test-begin "SICP Exercise 2.19")
(test-equal "Demonstration result" '(10 10) (run-exercise))
(test-equal "Zero amount" '1
  (cc 0 (list 5 2 1)))
(test-equal "No denominations" '0
  (cc 3 (list)))
(test-end "SICP Exercise 2.19")
