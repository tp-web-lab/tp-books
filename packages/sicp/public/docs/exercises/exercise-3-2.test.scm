; SICP Exercise 3.2
; Behavioral checks, not a proof of correctness or complexity.
; Implement the procedures used below; run-exercise is the example's entry point.
; These tests never load the proposed solution.

(test-begin "SICP Exercise 3.2")
(test-equal "Demonstration result" '2 (run-exercise))
(test-equal "Initially zero" '0
  ((make-monitored sqrt) 'how-many-calls?))
(test-equal "Reset then recount" '1
  (let ((m (make-monitored sqrt))) (m 4) (m 'reset-count) (m 9) (m 'how-many-calls?)))
(test-end "SICP Exercise 3.2")
