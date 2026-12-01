; SICP Exercise 3.17
; Behavioral checks, not a proof of correctness or complexity.
; Implement the procedures used below; run-exercise is the example's entry point.
; These tests never load the proposed solution.

(test-begin "SICP Exercise 3.17")
(test-equal "Demonstration result" '2 (run-exercise))
(test-equal "Empty structure" '0
  (count-pairs '()))
(test-equal "Shared tail counted once" '2
  (let ((tail (list 'a))) (count-pairs (cons tail tail))))
(test-end "SICP Exercise 3.17")
