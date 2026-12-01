; SICP Exercise 5.42
; Behavioral checks, not a proof of correctness or complexity.
; Implement the procedures used below; run-exercise is the example's entry point.
; These tests never load the proposed solution.

(test-begin "SICP Exercise 5.42")
(test-equal "Program scenario" "7" tp-test-program-output)
(test-equal "Lexical shadowing assignment" '1
  (compiled-value '((lambda(x) ((lambda(x) (set! x 9) x) 2) x) 1)))
(test-equal "Outer lexical assignment" '7
  (compiled-value '((lambda(x) ((lambda() (set! x 7))) x) 1)))
(test-end "SICP Exercise 5.42")
