; SICP Exercise 2.20
; Behavioral checks, not a proof of correctness or complexity.
; Implement the procedures used below; run-exercise is the example's entry point.
; These tests never load the proposed solution.

(test-begin "SICP Exercise 2.20")
(test-equal "Demonstration result" '((1 3 5 7) (2 4 6)) (run-exercise))
(test-equal "Singleton" '(4)
  (same-parity 4))
(test-equal "All odd" '(3 5 7)
  (same-parity 3 5 7))
(test-end "SICP Exercise 2.20")
