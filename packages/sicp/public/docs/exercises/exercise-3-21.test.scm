; SICP Exercise 3.21
; Behavioral checks, not a proof of correctness or complexity.
; Implement the procedures used below; run-exercise is the example's entry point.
; These tests never load the proposed solution.

(test-begin "SICP Exercise 3.21")
(test-equal "Demonstration result" '(b (b)) (run-exercise))
(test-equal "Empty front rejected" '#t
  (try (begin ((make-queue) 'front) #f) (catch (e) #t)))
(test-equal "Drain and reuse queue" '(#t 2)
  (let ((q (make-queue))) (q 'insert! 1) (q 'delete!) (let ((empty (q 'empty?))) (q 'insert! 2) (list empty (q 'front)))))
(test-end "SICP Exercise 3.21")
