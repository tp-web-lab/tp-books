; SICP Exercise 3.3
; Behavioral checks, not a proof of correctness or complexity.
; Implement the procedures used below; run-exercise is the example's entry point.
; These tests never load the proposed solution.

(test-begin "SICP Exercise 3.3")
(test-equal "Demonstration result" '("Incorrect password" 60) (run-exercise))
(test-equal "Exact balance can be withdrawn" '0
  (let ((a (make-account 5 'p))) ((a 'p 'withdraw) 5)))
(test-equal "Overdraft leaves balance unchanged" '("Insufficient funds" 5)
  (let ((a (make-account 5 'p))) (list ((a 'p 'withdraw) 6) ((a 'p 'withdraw) 0))))
(test-end "SICP Exercise 3.3")
