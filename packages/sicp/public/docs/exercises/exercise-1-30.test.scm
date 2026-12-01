; SICP Exercise 1.30
; Behavioral checks, not a proof of correctness or complexity.
; Implement the procedures used below; run-exercise is the example's entry point.
; These tests never load the proposed solution.

(test-begin "SICP Exercise 1.30")
(test-equal "Demonstration result" '5050 (run-exercise))
(test-equal "Empty sum" '0
  (sum identity 5 inc 1))
(test-equal "Singleton sum" '4
  (sum identity 4 inc 4))
(test-end "SICP Exercise 1.30")
