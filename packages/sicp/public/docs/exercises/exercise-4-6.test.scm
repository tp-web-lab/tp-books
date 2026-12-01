; SICP Exercise 4.6
; Behavioral checks, not a proof of correctness or complexity.
; Implement the procedures used below; run-exercise is the example's entry point.
; These tests never load the proposed solution.

(test-begin "SICP Exercise 4.6")
(test-equal "Program scenario" "7" tp-test-program-output)
(test-equal "Empty bindings" '7
  (eval '(let () 7) (setup-environment)))
(test-equal "Parallel binding scope" '12
  (eval '((lambda(x) (let ((x 2) (y x)) (+ x y))) 10) (setup-environment)))
(test-end "SICP Exercise 4.6")
