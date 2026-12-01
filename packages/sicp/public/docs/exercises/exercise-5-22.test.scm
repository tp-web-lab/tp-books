; SICP Exercise 5.22
; Behavioral checks, not a proof of correctness or complexity.
; Implement the procedures used below; run-exercise is the example's entry point.
; These tests never load the proposed solution.

(test-begin "SICP Exercise 5.22")
(test-equal "Program scenario" "((1 2 3 4) (1 2 3 4))" tp-test-program-output)
(test-equal "Non-destructive empty prefix" '(3)
  (let ((m (make-instrumented-machine operations append-controller))) (m 'set 'x '()) (m 'set 'y '(3)) (m 'start) (m 'get 'val)))
(test-equal "Destructive empty prefix" '(4)
  (let ((m (make-instrumented-machine operations append!-controller))) (m 'set 'x '()) (m 'set 'y '(4)) (m 'start) (m 'get 'val)))
(test-equal "Empty suffix" '(1)
  (let ((m (make-instrumented-machine operations append-controller))) (m 'set 'x '(1)) (m 'set 'y '()) (m 'start) (m 'get 'val)))
(test-end "SICP Exercise 5.22")
