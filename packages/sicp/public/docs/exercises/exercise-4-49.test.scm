; SICP Exercise 4.49
; Behavioral checks, not a proof of correctness or complexity.
; Implement the procedures used below; run-exercise is the example's entry point.
; These tests never load the proposed solution.

(test-begin "SICP Exercise 4.49")
(test-equal "Program scenario" "1" tp-test-program-output)
(test-equal "Empty sentence rejected" '()
  (amb-values '(parse '()) 20))
(test-equal "Simple complete sentence" '1
  (length (amb-values '(parse '(a cat sleeps)) 20)))
(test-equal "Trailing word rejected" '()
  (amb-values '(parse '(a cat sleeps cat)) 20))
(test-end "SICP Exercise 4.49")
