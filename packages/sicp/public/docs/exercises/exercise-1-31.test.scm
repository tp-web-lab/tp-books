; SICP Exercise 1.31
; Behavioral checks, not a proof of correctness or complexity.
; Implement the procedures used below; run-exercise is the example's entry point.
; These tests never load the proposed solution.

(test-begin "SICP Exercise 1.31")
(test-equal "Demonstration result" '(720 720 #t) (run-exercise))
(test-equal "Empty product" '1
  (product identity 5 inc 1))
(test-equal "Singleton product" '4
  (product-iter identity 4 inc 4))
(test-end "SICP Exercise 1.31")
