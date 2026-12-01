; SICP Exercise 4.21
; Behavioral checks, not a proof of correctness or complexity.
; Implement the procedures used below; run-exercise is the example's entry point.
; These tests never load the proposed solution.

(test-begin "SICP Exercise 4.21")
(test-equal "Program scenario" "120" tp-test-program-output)
(test-equal "Empty letrec" '9
  (eval '(letrec () 9) (setup-environment)))
(test-equal "Recursive base and multiple calls" '(1 6)
  (eval '(letrec ((f (lambda(n) (if (= n 0) 1 (* n (f (- n 1))))))) (list (f 0) (f 3))) (setup-environment)))
(test-end "SICP Exercise 4.21")
