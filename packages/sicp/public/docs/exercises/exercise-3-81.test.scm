; SICP Exercise 3.81
; Behavioral checks, not a proof of correctness or complexity.
; Implement the procedures used below; run-exercise is the example's entry point.
; These tests never load the proposed solution.

(test-begin "SICP Exercise 3.81")
(test-equal "Demonstration result" '#t (run-exercise))
(test-equal "Empty request stream" '()
  (stream-take (random-stream '() 1) 3))
(test-equal "Reset zero then generate" '(0 1)
  (stream-take (random-stream (list->stream '((reset 0) generate)) 7) 2))
(test-end "SICP Exercise 3.81")
