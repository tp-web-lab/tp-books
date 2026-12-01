; SICP Exercise 3.56
; Behavioral checks, not a proof of correctness or complexity.
; Implement the procedures used below; run-exercise is the example's entry point.
; These tests never load the proposed solution.

(test-begin "SICP Exercise 3.56")
(test-equal "Demonstration result" '(1 2 3 4 5 6 8 9 10 12 15 16 18 20 24) (run-exercise))
(test-equal "Hamming initial value" '1
  (stream-ref hamming 0))
(test-equal "Next distinct Hamming number" '25
  (stream-ref hamming 15))
(test-end "SICP Exercise 3.56")
