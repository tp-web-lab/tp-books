; SICP Exercise 3.61
; Behavioral checks, not a proof of correctness or complexity.
; Implement the procedures used below; run-exercise is the example's entry point.
; These tests never load the proposed solution.

(test-begin "SICP Exercise 3.61")
(test-equal "Demonstration result" '(1 0 0 0 0) (run-exercise))
(test-equal "Nonunit inverse rejected" '#t
  (try (begin (invert-unit-series (scale-stream ones 2)) #f) (catch (e) #t)))
(test-equal "Inverse geometric series" '(1 -1 0 0)
  (stream-take (invert-unit-series ones) 4))
(test-end "SICP Exercise 3.61")
