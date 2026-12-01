(define (fringe tree) (cond ((null? tree) '()) ((pair? tree) (append (fringe (car tree)) (fringe (cdr tree)))) (else (list tree))))

(define (run-exercise)
  (fringe '((1 2) (3 4))))
