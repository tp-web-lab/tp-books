; SICP Exercise 4.5
; Behavioral checks, not a proof of correctness or complexity.
; Implement the procedures used below; run-exercise is the example's entry point.
; These tests never load the proposed solution.

(test-begin "SICP Exercise 4.5")
(test-equal "Program scenario" "25" tp-test-program-output)
(test-equal "False recipient is not called" '9
  (eval '(cond (false => (lambda(x) (/ 1 0))) (else 9)) (setup-environment)))
(test-equal "Predicate evaluated once" '2
  (eval '(begin (define n 0) (cond ((begin (set! n (+ n 1)) n) => (lambda(x) (+ x n))) )) (setup-environment)))
(test-end "SICP Exercise 4.5")
