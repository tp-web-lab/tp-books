; SICP Exercise 4.7
; Behavioral checks, not a proof of correctness or complexity.
; Implement the procedures used below; run-exercise is the example's entry point.
; These tests never load the proposed solution.

(test-begin "SICP Exercise 4.7")
(test-equal "Program scenario" "15" tp-test-program-output)
(test-equal "Empty bindings" '7
  (eval '(let* () 7) (setup-environment)))
(test-equal "Repeated binding shadows" '5
  (eval '(let* ((x 2) (x (+ x 3))) x) (setup-environment)))
(test-end "SICP Exercise 4.7")
