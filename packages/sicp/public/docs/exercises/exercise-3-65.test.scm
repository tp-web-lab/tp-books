; SICP Exercise 3.65
; Behavioral checks, not a proof of correctness or complexity.
; Implement the procedures used below; run-exercise is the example's entry point.
; These tests never load the proposed solution.

(test-begin "SICP Exercise 3.65")
(test-equal "Demonstration result" '#t (run-exercise))
(test-equal "Constant Euler transform" '(1 1 1)
  (stream-take (euler-transform ones) 3))
(test-equal "Acceleration on a constant" '(1 1 1)
  (stream-take (accelerated-sequence euler-transform ones) 3))
(test-end "SICP Exercise 3.65")
