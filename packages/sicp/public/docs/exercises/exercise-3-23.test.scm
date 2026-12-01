; SICP Exercise 3.23
; Behavioral checks, not a proof of correctness or complexity.
; Implement the procedures used below; run-exercise is the example's entry point.
; These tests never load the proposed solution.

(test-begin "SICP Exercise 3.23")
(test-equal "Demonstration result" '(1 3 2) (run-exercise))
(test-equal "Empty deletion rejected" '#t
  (try (begin ((make-deque) 'front-delete!) #f) (catch (e) #t)))
(test-equal "Both ends share singleton, then reuse" '(7 8 8)
  (let ((d (make-deque))) (d 'front-insert! 7) (let ((v (d 'rear-delete!))) (d 'rear-insert! 8) (list v (d 'front) (d 'rear)))))
(test-end "SICP Exercise 3.23")
