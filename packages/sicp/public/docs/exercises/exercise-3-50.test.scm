; SICP Exercise 3.50
; Behavioral checks, not a proof of correctness or complexity.
; Implement the procedures used below; run-exercise is the example's entry point.
; These tests never load the proposed solution.

(test-begin "SICP Exercise 3.50")
(test-equal "Demonstration result" '(3 6 9 12 15) (run-exercise))
(test-equal "One input empty" '()
  (stream-take (stream-map + '() integers) 3))
(test-equal "Shortest input stops map" '(11)
  (stream-take (stream-map + (list->stream '(1 2)) (list->stream '(10))) 5))
(test-end "SICP Exercise 3.50")
