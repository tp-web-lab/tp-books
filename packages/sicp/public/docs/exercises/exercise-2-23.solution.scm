(define (my-for-each f xs) (if (null? xs) #t (begin (f (car xs)) (my-for-each f (cdr xs)))))

(define (run-exercise)
  (let ((total 0)) (my-for-each (lambda(x)(set! total (+ total x))) '(1 2 3)) total))
