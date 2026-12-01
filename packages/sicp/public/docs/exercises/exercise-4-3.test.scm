; SICP Exercise 4.3
; Behavioral checks, not a proof of correctness or complexity.
; Implement the procedures used below; run-exercise is the example's entry point.
; These tests never load the proposed solution.

(test-begin "SICP Exercise 4.3")
(test-equal "Program scenario" "49" tp-test-program-output)
(test-equal "False branch" '9
  (eval '(if false 1 9) (setup-environment)))
(test-equal "Closure captures local binding" '7
  (eval '((lambda(x) ((lambda(y) (+ x y)) 2)) 5) (setup-environment)))
(test-end "SICP Exercise 4.3")
