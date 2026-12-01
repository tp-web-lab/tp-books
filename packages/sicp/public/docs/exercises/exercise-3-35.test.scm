; SICP Exercise 3.35
; Behavioral checks, not a proof of correctness or complexity.
; Implement the procedures used below; run-exercise is the example's entry point.
; These tests never load the proposed solution.

(test-begin "SICP Exercise 3.35")
(test-equal "Demonstration result" '7 (run-exercise))
(test-equal "Square zero" '0
  (let ((a (make-connector)) (b (make-connector))) (squarer a b) (a 'set! 0 'user) (b 'value)))
(test-equal "Negative square rejected" '#t
  (try (begin (let ((a (make-connector)) (b (make-connector))) (squarer a b) (b 'set! -1 'user)) #f) (catch (e) #t)))
(test-end "SICP Exercise 3.35")
