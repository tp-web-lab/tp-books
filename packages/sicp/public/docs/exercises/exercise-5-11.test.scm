; SICP Exercise 5.11
; Behavioral checks, not a proof of correctness or complexity.
; Implement the procedures used below; run-exercise is the example's entry point.
; These tests never load the proposed solution.

(test-begin "SICP Exercise 5.11")
(test-equal "Program scenario" "(1 2 mismatch)" tp-test-program-output)
(test-equal "Balanced checked stack" '7
  (let ((test-machine (make-instrumented-machine arithmetic-operations '((assign x (const 7)) (save x) (assign x (const 0)) (restore x))))) (test-machine 'start) (test-machine 'get 'x)))
(test-equal "Underflow rejected" '#t
  (try (begin (let ((test-machine (make-instrumented-machine arithmetic-operations '((restore x))))) (test-machine 'start) (test-machine 'get 'x)) #f) (catch (e) #t)))
(test-end "SICP Exercise 5.11")
