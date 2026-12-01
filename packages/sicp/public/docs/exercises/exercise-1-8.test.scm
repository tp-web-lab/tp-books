; SICP Exercise 1.8
; Behavioral checks, not a proof of correctness or complexity.
; Implement the procedures used below; run-exercise is the example's entry point.
; These tests never load the proposed solution.

(test-begin "SICP Exercise 1.8")
(test-equal "Demonstration result" '(#t #t) (run-exercise))
(test-equal "Zero" '0
  (cube-root 0))
(test-equal "Negative cube" '#t
  (< (abs (+ (cube-root -125) 5)) 1e-8))
(test-end "SICP Exercise 1.8")
