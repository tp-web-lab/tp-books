; SICP Exercise 3.1
; Behavioral checks, not a proof of correctness or complexity.
; Implement the procedures used below; run-exercise is the example's entry point.
; These tests never load the proposed solution.

(test-begin "SICP Exercise 3.1")
(test-equal "Demonstration result" '(15 25) (run-exercise))
(test-equal "Zero increment" '7
  ((make-accumulator 7) 0))
(test-equal "Independent states" '(-2 11 1)
  (let ((a (make-accumulator 0)) (b (make-accumulator 10))) (list (a -2) (b 1) (a 3))))
(test-end "SICP Exercise 3.1")
