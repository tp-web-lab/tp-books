; SICP Exercise 1.42
; Behavioral checks, not a proof of correctness or complexity.
; Implement the procedures used below; run-exercise is the example's entry point.
; These tests never load the proposed solution.

(test-begin "SICP Exercise 1.42")
(test-equal "Demonstration result" '49 (run-exercise))
(test-equal "Composition order" '11
  ((compose (lambda (x) (+ x 3)) (lambda (x) (* x 2))) 4))
(test-end "SICP Exercise 1.42")
