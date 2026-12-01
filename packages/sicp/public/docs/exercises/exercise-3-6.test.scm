; SICP Exercise 3.6
; Behavioral checks, not a proof of correctness or complexity.
; Implement the procedures used below; run-exercise is the example's entry point.
; These tests never load the proposed solution.

(test-begin "SICP Exercise 3.6")
(test-equal "Demonstration result" '#t (run-exercise))
(test-equal "Zero seed first value" '1
  ((make-random 0) 'generate))
(test-equal "Reset restores same sequence" '#t
  (let ((r (make-random 7))) (let ((a (r 'generate))) (r 'reset 7) (= a (r 'generate)))))
(test-end "SICP Exercise 3.6")
