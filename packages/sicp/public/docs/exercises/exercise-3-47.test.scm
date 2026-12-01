; SICP Exercise 3.47
; Behavioral checks, not a proof of correctness or complexity.
; Implement the procedures used below; run-exercise is the example's entry point.
; These tests never load the proposed solution.

(test-begin "SICP Exercise 3.47")
(test-equal "Demonstration result" '(#t #t #f #t) (run-exercise))
(test-equal "Zero capacity rejected" '#t
  (try (begin (make-semaphore 0) #f) (catch (e) #t)))
(test-equal "Unmatched release rejected" '#t
  (try (begin ((make-semaphore 1) 'release) #f) (catch (e) #t)))
(test-equal "Single permit exhaustion" '(#t #f)
  (let ((s (make-semaphore 1))) (list (s 'try-acquire) (s 'try-acquire))))
(test-end "SICP Exercise 3.47")
