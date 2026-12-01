; SICP Exercise 5.40
; Behavioral checks, not a proof of correctness or complexity.
; Implement the procedures used below; run-exercise is the example's entry point.
; These tests never load the proposed solution.

(test-begin "SICP Exercise 5.40")
(test-equal "Program scenario" "(7 (((x)) ((y) (x))))" tp-test-program-output)
(test-equal "Nested shadowing" '8
  (compiled-value '((lambda(x) ((lambda(x) x) 8)) 3)))
(test-equal "Compile environment restored" '()
  compile-time-environment)
(test-end "SICP Exercise 5.40")
