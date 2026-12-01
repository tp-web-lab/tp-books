; SICP Exercise 3.48
; Behavioral checks, not a proof of correctness or complexity.
; Implement the procedures used below; run-exercise is the example's entry point.
; These tests never load the proposed solution.

(test-begin "SICP Exercise 3.48")
(test-equal "Demonstration result" '(20 10) (run-exercise))
(test-equal "Same-account exchange is a no-op" '7
  (let ((a (make-serialized-account 7))) (serialized-exchange a a) (a 'balance)))
(test-equal "Reverse exchange restores balances" '(1 2)
  (let ((a (make-serialized-account 1)) (b (make-serialized-account 2))) (serialized-exchange a b) (serialized-exchange b a) (list (a 'balance) (b 'balance))))
(test-end "SICP Exercise 3.48")
