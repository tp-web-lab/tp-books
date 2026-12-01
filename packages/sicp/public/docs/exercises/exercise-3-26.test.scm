; SICP Exercise 3.26
; Behavioral checks, not a proof of correctness or complexity.
; Implement the procedures used below; run-exercise is the example's entry point.
; These tests never load the proposed solution.

(test-begin "SICP Exercise 3.26")
(test-equal "Demonstration result" '(b #f) (run-exercise))
(test-equal "Empty tree lookup" '#f
  ((make-tree-table <) 'lookup 0))
(test-equal "Overwrite and negative key" '(7 8)
  (let ((t (make-tree-table <))) (t 'insert! -1 4) (t 'insert! 2 8) (t 'insert! -1 7) (list (t 'lookup -1) (t 'lookup 2))))
(test-end "SICP Exercise 3.26")
