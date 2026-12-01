; SICP Exercise 3.75
; Behavioral checks, not a proof of correctness or complexity.
; Implement the procedures used below; run-exercise is the example's entry point.
; These tests never load the proposed solution.

(test-begin "SICP Exercise 3.75")
(test-equal "Demonstration result" '(0 0 0 -1 1) (run-exercise))
(test-equal "Empty smoothing input" '()
  (stream-take (smoothed-zero-crossings '() 0 0) 3))
(test-equal "Constant positive signal" '(0 0 0)
  (stream-take (smoothed-zero-crossings (list->stream '(2 2 2)) 0 0) 3))
(test-end "SICP Exercise 3.75")
