; SICP Exercise 3.24
; Behavioral checks, not a proof of correctness or complexity.
; Implement the procedures used below; run-exercise is the example's entry point.
; These tests never load the proposed solution.

(test-begin "SICP Exercise 3.24")
(test-equal "Demonstration result" 'near (run-exercise))
(test-equal "Missing key" '#f
  ((make-table equal?) 'lookup 'absent))
(test-equal "Overwrite existing key" '2
  (let ((t (make-table equal?))) (t 'insert! 'a 1) (t 'insert! 'a 2) (t 'lookup 'a)))
(test-end "SICP Exercise 3.24")
