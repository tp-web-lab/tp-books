; SICP Exercise 5.3
; Behavioral checks, not a proof of correctness or complexity.
; Implement the procedures used below; run-exercise is the example's entry point.
; These tests never load the proposed solution.

(test-begin "SICP Exercise 5.3")
(test-equal "Program scenario" "#t" tp-test-program-output)
(test-equal "Unit square root" '#t
  (< (abs (- (begin (m 'set 'x 1) (m 'start) (m 'get 'guess)) 1)) 1e-6))
(test-equal "Another square root" '#t
  (< (abs (- (begin (m 'set 'x 16) (m 'start) (m 'get 'guess)) 4)) 1e-6))
(test-end "SICP Exercise 5.3")
