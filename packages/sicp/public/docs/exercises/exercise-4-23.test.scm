; SICP Exercise 4.23
; Behavioral checks, not a proof of correctness or complexity.
; Implement the procedures used below; run-exercise is the example's entry point.
; These tests never load the proposed solution.

(test-begin "SICP Exercise 4.23")
(test-equal "Program scenario" "36" tp-test-program-output)
(test-equal "Empty let bindings" '9
  ((analyze '(let () 9)) (setup-environment)))
(test-equal "Parallel let scope" '5
  ((analyze '((lambda(x) (let ((x 1) (y x)) (+ x y))) 4)) (setup-environment)))
(test-end "SICP Exercise 4.23")
