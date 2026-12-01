; SICP Exercise 3.55
; Behavioral checks, not a proof of correctness or complexity.
; Implement the procedures used below; run-exercise is the example's entry point.
; These tests never load the proposed solution.

(test-begin "SICP Exercise 3.55")
(test-equal "Demonstration result" '(1 3 6 10 15) (run-exercise))
(test-equal "Singleton sum" '(7)
  (stream-take (partial-sums (list->stream '(7))) 3))
(test-equal "Negative terms" '(3 -1 1)
  (stream-take (partial-sums (list->stream '(3 -4 2))) 3))
(test-end "SICP Exercise 3.55")
