; SICP Exercise 3.82
; Behavioral checks, not a proof of correctness or complexity.
; Implement the procedures used below; run-exercise is the example's entry point.
; These tests never load the proposed solution.

(test-begin "SICP Exercise 3.82")
(test-equal "Demonstration result" '#t (run-exercise))
(test-equal "Always true integrand" '(6 6 6)
  (stream-take (estimate-integral-stream (lambda(x y) #t) 0 2 0 3) 3))
(test-equal "Always false integrand" '(0 0 0)
  (stream-take (estimate-integral-stream (lambda(x y) #f) 0 2 0 3) 3))
(test-end "SICP Exercise 3.82")
