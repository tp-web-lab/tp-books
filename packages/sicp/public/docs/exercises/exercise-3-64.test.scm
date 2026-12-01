; SICP Exercise 3.64
; Behavioral checks, not a proof of correctness or complexity.
; Implement the procedures used below; run-exercise is the example's entry point.
; These tests never load the proposed solution.

(test-begin "SICP Exercise 3.64")
(test-equal "Demonstration result" '#t (run-exercise))
(test-equal "Constant sequence limit" '1
  (stream-limit ones 1/10))
(test-equal "Different square root" '#t
  (< (abs (- (stream-limit (sqrt-stream 9) 1e-8) 3)) 1e-7))
(test-end "SICP Exercise 3.64")
