; SICP Exercise 4.11
; Behavioral checks, not a proof of correctness or complexity.
; Implement the procedures used below; run-exercise is the example's entry point.
; These tests never load the proposed solution.

(test-begin "SICP Exercise 4.11")
(test-equal "Program scenario" "12" tp-test-program-output)
(test-equal "False value is bound" '#f
  (eval '(begin (define x false) x) (setup-environment)))
(test-equal "Inner definition does not replace outer" '2
  (eval '(begin (define x 2) ((lambda() (define x 7) x)) x) (setup-environment)))
(test-end "SICP Exercise 4.11")
