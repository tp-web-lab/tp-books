; SICP Exercise 3.80
; Behavioral checks, not a proof of correctness or complexity.
; Implement the procedures used below; run-exercise is the example's entry point.
; These tests never load the proposed solution.

(test-begin "SICP Exercise 3.80")
(test-equal "Demonstration result" '((10 10 99/10) (0 1 19/10)) (run-exercise))
(test-equal "Zero-energy circuit" '((0 0 0) (0 0 0))
  (let ((r ((RLC 1 1 1 1/10) 0 0))) (list (stream-take (car r) 3) (stream-take (cdr r) 3))))
(test-equal "Initial conditions retained" '(5 6)
  (let ((r ((RLC 2 3 4 1/10) 5 6))) (list (stream-car (car r)) (stream-car (cdr r)))))
(test-end "SICP Exercise 3.80")
