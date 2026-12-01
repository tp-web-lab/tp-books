; SICP Exercise 3.62
; Behavioral checks, not a proof of correctness or complexity.
; Implement the procedures used below; run-exercise is the example's entry point.
; These tests never load the proposed solution.

(test-begin "SICP Exercise 3.62")
(test-equal "Demonstration result" '(0 1 0 1/3 0 2/15) (run-exercise))
(test-equal "Zero denominator constant rejected" '#t
  (try (begin (div-series ones sine-series) #f) (catch (e) #t)))
(test-equal "Nonunit denominator normalization" '(1/2 0 0 0)
  (stream-take (div-series ones (scale-stream ones 2)) 4))
(test-end "SICP Exercise 3.62")
