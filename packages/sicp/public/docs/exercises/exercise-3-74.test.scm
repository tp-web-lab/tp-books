; SICP Exercise 3.74
; Behavioral checks, not a proof of correctness or complexity.
; Implement the procedures used below; run-exercise is the example's entry point.
; These tests never load the proposed solution.

(test-begin "SICP Exercise 3.74")
(test-equal "Demonstration result" '(0 0 -1 0 1) (run-exercise))
(test-equal "Empty signal" '()
  (stream-take (zero-crossings '()) 4))
(test-equal "Transitions through zero" '(-1 1 -1)
  (stream-take (zero-crossings (list->stream '(-1 0 -1))) 3))
(test-end "SICP Exercise 3.74")
