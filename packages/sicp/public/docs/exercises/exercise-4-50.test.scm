; SICP Exercise 4.50
; Behavioral checks, not a proof of correctness or complexity.
; Implement the procedures used below; run-exercise is the example's entry point.
; These tests never load the proposed solution.

(test-begin "SICP Exercise 4.50")
(test-equal "Program scenario" "6" tp-test-program-output)
(test-equal "Bounded sentence generation" '1
  (length (amb-values '(sentence) 1)))
(test-equal "First two generated sentences differ" '#t
  (let ((xs (amb-values '(sentence) 2))) (not (equal? (car xs) (cadr xs)))))
(test-end "SICP Exercise 4.50")
