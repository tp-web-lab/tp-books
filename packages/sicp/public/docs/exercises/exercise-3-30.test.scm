; SICP Exercise 3.30
; Behavioral checks, not a proof of correctness or complexity.
; Implement the procedures used below; run-exercise is the example's entry point.
; These tests never load the proposed solution.

(test-begin "SICP Exercise 3.30")
(test-equal "Demonstration result" '(0 0 1) (run-exercise))
(test-equal "One-bit zero sum" '(0 0)
  (let ((a (make-wire)) (b (make-wire)) (s (make-wire)) (ci (make-wire)) (co (make-wire))) (ripple-carry-adder (list a) (list b) (list s) ci co) (a 'set! 0) (b 'set! 0) (ci 'set! 0) (propagate) (list (s 'get) (co 'get))))
(test-equal "One-bit carry input" '(1 1)
  (let ((a (make-wire)) (b (make-wire)) (s (make-wire)) (ci (make-wire)) (co (make-wire))) (ripple-carry-adder (list a) (list b) (list s) ci co) (a 'set! 1) (b 'set! 1) (ci 'set! 1) (propagate) (list (s 'get) (co 'get))))
(test-end "SICP Exercise 3.30")
