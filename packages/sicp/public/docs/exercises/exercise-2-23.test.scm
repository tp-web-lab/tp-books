; SICP Exercise 2.23
; Behavioral checks, not a proof of correctness or complexity.
; Implement the procedures used below; run-exercise is the example's entry point.
; These tests never load the proposed solution.

(test-begin "SICP Exercise 2.23")
(test-equal "Demonstration result" '6 (run-exercise))
(test-equal "Empty traversal" '0
  (let ((n 0)) (my-for-each (lambda (x) (set! n (+ n 1))) (list)) n))
(test-end "SICP Exercise 2.23")
