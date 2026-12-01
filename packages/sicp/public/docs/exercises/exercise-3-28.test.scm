; SICP Exercise 3.28
; Behavioral checks, not a proof of correctness or complexity.
; Implement the procedures used below; run-exercise is the example's entry point.
; These tests never load the proposed solution.

(test-begin "SICP Exercise 3.28")
(test-equal "Demonstration result" '(0 1) (run-exercise))
(test-equal "All input pairs" '(0 1 1 1)
  (map (lambda(bits) (let ((a (make-wire)) (b (make-wire)) (o (make-wire))) (or-gate a b o) (a 'set! (car bits)) (b 'set! (cadr bits)) (propagate) (o 'get))) '((0 0) (0 1) (1 0) (1 1))))
(test-equal "Signal can return to zero" '0
  (let ((a (make-wire)) (b (make-wire)) (o (make-wire))) (or-gate a b o) (a 'set! 1) (propagate) (a 'set! 0) (propagate) (o 'get)))
(test-end "SICP Exercise 3.28")
