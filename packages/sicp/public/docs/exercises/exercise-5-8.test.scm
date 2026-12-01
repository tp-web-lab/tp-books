; SICP Exercise 5.8
; Behavioral checks, not a proof of correctness or complexity.
; Implement the procedures used below; run-exercise is the example's entry point.
; These tests never load the proposed solution.

(test-begin "SICP Exercise 5.8")
(test-equal "Program scenario" "#t" tp-test-program-output)
(test-equal "Adjacent distinct labels accepted" '7
  (let ((test-machine (make-instrumented-machine arithmetic-operations '(a b (assign x (const 7)))))) (test-machine 'start) (test-machine 'get 'x)))
(test-equal "Duplicate adjacent labels rejected" '#t
  (try (begin (make-instrumented-machine arithmetic-operations '(a a (assign x (const 1)))) #f) (catch (e) #t)))
(test-end "SICP Exercise 5.8")
