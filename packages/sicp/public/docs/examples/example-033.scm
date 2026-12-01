(define squares (list 1 4 9 16 25))

(define odds (list 1 3 5 7))

(define (append list1 list2)
  (if (null? list1)
      list2
      (cons (car list1) (append (cdr list1) list2))))

; Run the successive queries in the order shown in the book.
(define (run-example)
  (begin
  (let ((result (append squares odds))) (if (not (eq? result #void)) (begin (write result) (newline))))
  (append odds squares)
)
)
