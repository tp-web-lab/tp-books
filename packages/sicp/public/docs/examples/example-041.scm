;; for_each to be given by student

; Run the successive queries in the order shown in the book.
(define (run-example)
  (for-each 
   (lambda (x) (newline) (display x))
   (list 57 321 88))
)
