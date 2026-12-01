(define nil '())

(define (scale-tree tree factor)
  (cond ((null? tree) nil)
     ((not (pair? tree)) (* tree factor))
     (else (cons (scale-tree (car tree) factor)
                 (scale-tree (cdr tree) factor)))))

; Run the successive queries in the order shown in the book.
(define (run-example)
  (scale-tree (list 1 (list 2 (list 3 4) 5) (list 6 7))
            10)
)
