; SICP Exercise 5.9
; Behavioral checks, not a proof of correctness or complexity.
; Implement the procedures used below; run-exercise is the example's entry point.
; These tests never load the proposed solution.

(test-begin "SICP Exercise 5.9")
(test-equal "Program scenario" "#t" tp-test-program-output)
(test-equal "Register operands accepted" '7
  (let ((test-machine (make-instrumented-machine arithmetic-operations '((assign x (const 4)) (assign x (op +) (reg x) (const 3)))))) (test-machine 'start) (test-machine 'get 'x)))
(test-equal "Label operand rejected" '#t
  (try (begin (let ((test-machine (make-instrumented-machine arithmetic-operations '(start (assign x (op *) (const 2) (label start)))))) (test-machine 'start) (test-machine 'get 'x)) #f) (catch (e) #t)))
(test-end "SICP Exercise 5.9")
