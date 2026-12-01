; SICP Exercise 3.37
; Behavioral checks, not a proof of correctness or complexity.
; Implement the procedures used below; run-exercise is the example's entry point.
; These tests never load the proposed solution.

(test-begin "SICP Exercise 3.37")
(test-equal "Demonstration result" '100 (run-exercise))
(test-equal "Freezing point" '32
  (let* ((c (make-connector)) (f (celsius->fahrenheit c))) (c 'set! 0 'user) (f 'value)))
(test-equal "Negative shared point" '-40
  (let* ((c (make-connector)) (f (celsius->fahrenheit c))) (f 'set! -40 'user) (c 'value)))
(test-end "SICP Exercise 3.37")
