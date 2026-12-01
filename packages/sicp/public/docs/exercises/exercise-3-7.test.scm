; SICP Exercise 3.7
; Behavioral checks, not a proof of correctness or complexity.
; Implement the procedures used below; run-exercise is the example's entry point.
; These tests never load the proposed solution.

(test-begin "SICP Exercise 3.7")
(test-equal "Demonstration result" '(80 85) (run-exercise))
(test-equal "Wrong original password rejected" '#t
  (try (begin (make-joint (make-account 5 'a) 'wrong 'b) #f) (catch (e) #t)))
(test-equal "Joint deposit visible through original" '7
  (let* ((a (make-account 5 'a)) (b (make-joint a 'a 'b))) ((b 'b 'deposit) 2) ((a 'a 'withdraw) 0)))
(test-end "SICP Exercise 3.7")
