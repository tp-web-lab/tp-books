; SICP Exercise 5.41
; Behavioral checks, not a proof of correctness or complexity.
; Implement the procedures used below; run-exercise is the example's entry point.
; These tests never load the proposed solution.

(test-begin "SICP Exercise 5.41")
(test-equal "Program scenario" "((1 0) (0 0) not-found)" tp-test-program-output)
(test-equal "Empty compile environment" 'not-found
  (find-variable 'x '()))
(test-equal "Nonzero offset" '(0 2)
  (find-variable 'z '((x y z))))
(test-end "SICP Exercise 5.41")
