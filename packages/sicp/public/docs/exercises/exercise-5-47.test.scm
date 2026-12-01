; SICP Exercise 5.47
; Behavioral checks, not a proof of correctness or complexity.
; Implement the procedures used below; run-exercise is the example's entry point.
; These tests never load the proposed solution.

(test-begin "SICP Exercise 5.47")
(test-equal "Program scenario" "(37 50)" tp-test-program-output)
(test-equal "Compiled calls interpreted, new input" '2
  (begin (interpreted-value '(define (boundary-f x) (+ x 2))) (compiled-value '(boundary-f 0))))
(test-equal "Interpreted calls compiled, new input" '12
  (begin (compiled-value '(define (boundary-g x) (* x 3))) (interpreted-value '(boundary-g 4))))
(test-end "SICP Exercise 5.47")
