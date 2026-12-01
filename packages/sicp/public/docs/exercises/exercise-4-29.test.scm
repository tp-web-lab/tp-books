; SICP Exercise 4.29
; Behavioral checks, not a proof of correctness or complexity.
; Implement the procedures used below; run-exercise is the example's entry point.
; These tests never load the proposed solution.

(test-begin "SICP Exercise 4.29")
(test-equal "Program scenario" "49" tp-test-program-output)
(test-equal "Delayed operator" '5
  (actual-value '((lambda(f) (f 3)) ((lambda(x) x) (lambda(n) (+ n 2)))) (setup-environment)))
(test-equal "Unused argument not forced" '8
  (actual-value '((lambda(x) 8) (/ 1 0)) (setup-environment)))
(test-end "SICP Exercise 4.29")
