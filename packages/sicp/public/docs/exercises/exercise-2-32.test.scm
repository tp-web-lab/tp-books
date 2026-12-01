; SICP Exercise 2.32
; Behavioral checks, not a proof of correctness or complexity.
; Implement the procedures used below; run-exercise is the example's entry point.
; These tests never load the proposed solution.

(test-begin "SICP Exercise 2.32")
(test-equal "Demonstration result" '(() (3) (2) (2 3) (1) (1 3) (1 2) (1 2 3)) (run-exercise))
(test-equal "Empty set" '(())
  (subsets (list)))
(test-equal "Singleton set" '(() (8))
  (subsets (list 8)))
(test-end "SICP Exercise 2.32")
