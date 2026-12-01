; SICP Exercise 4.10
; Behavioral checks, not a proof of correctness or complexity.
; Implement the procedures used below; run-exercise is the example's entry point.
; These tests never load the proposed solution.

(test-begin "SICP Exercise 4.10")
(test-equal "Program scenario" "49" tp-test-program-output)
(test-equal "Zero-argument function" '8
  (eval '(call (function () 8)) (setup-environment)))
(test-equal "Nested function scope" '5
  (eval '(call (function (x) (call (function (y) (call + x y)) 2)) 3) (setup-environment)))
(test-end "SICP Exercise 4.10")
