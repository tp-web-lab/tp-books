; SICP Exercise 3.33
; Behavioral checks, not a proof of correctness or complexity.
; Implement the procedures used below; run-exercise is the example's entry point.
; These tests never load the proposed solution.

(test-begin "SICP Exercise 3.33")
(test-equal "Demonstration result" '20 (run-exercise))
(test-equal "Average zero and negative" '-2
  (let ((a (make-connector)) (b (make-connector)) (c (make-connector))) (averager a b c) (a 'set! 0 'user) (b 'set! -4 'user) (c 'value)))
(test-equal "Forget propagated value" '#f
  (let ((a (make-connector)) (b (make-connector)) (c (make-connector))) (averager a b c) (a 'set! 2 'user) (b 'set! 4 'user) (a 'forget! 'user) (c 'has?)))
(test-end "SICP Exercise 3.33")
