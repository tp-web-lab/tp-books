; SICP Exercise 3.70
; Behavioral checks, not a proof of correctness or complexity.
; Implement the procedures used below; run-exercise is the example's entry point.
; These tests never load the proposed solution.

(test-begin "SICP Exercise 3.70")
(test-equal "Demonstration result" '((1 1) (1 7) (1 11)) (run-exercise))
(test-equal "Empty weighted merge" '(1 3)
  (stream-take (merge-weighted '() (list->stream '(1 3)) (lambda(x) x)) 4))
(test-equal "Equal weights are both retained" '(1 1 2 3)
  (stream-take (merge-weighted (list->stream '(1 2)) (list->stream '(1 3)) (lambda(x) x)) 4))
(test-end "SICP Exercise 3.70")
