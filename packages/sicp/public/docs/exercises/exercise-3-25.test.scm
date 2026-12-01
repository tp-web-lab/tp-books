; SICP Exercise 3.25
; Behavioral checks, not a proof of correctness or complexity.
; Implement the procedures used below; run-exercise is the example's entry point.
; These tests never load the proposed solution.

(test-begin "SICP Exercise 3.25")
(test-equal "Demonstration result" '(1 2) (run-exercise))
(test-equal "Root key" '7
  (let ((t (make-table))) (t 'insert! '() 7) (t 'lookup '())))
(test-equal "Sibling keys and overwrite" '(3 2 #f)
  (let ((t (make-table))) (t 'insert! '(a b) 1) (t 'insert! '(a c) 2) (t 'insert! '(a b) 3) (list (t 'lookup '(a b)) (t 'lookup '(a c)) (t 'lookup '(a)))))
(test-end "SICP Exercise 3.25")
