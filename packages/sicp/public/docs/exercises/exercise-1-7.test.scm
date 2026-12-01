; SICP Exercise 1.7
; Behavioral checks, not a proof of correctness or complexity.
; Implement the procedures used below; run-exercise is the example's entry point.
; These tests never load the proposed solution.

(test-begin "SICP Exercise 1.7")
(test-equal "Demonstration result" '(#t #t) (run-exercise))
(test-equal "Zero" '0
  (new-sqrt 0))
(test-equal "Unit root" '#t
  (< (abs (- (new-sqrt 1) 1)) 1e-9))
(test-end "SICP Exercise 1.7")
