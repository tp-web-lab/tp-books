(define (symbol-list-equal? a b)
 (cond ((and (pair? a) (pair? b)) (and (symbol-list-equal? (car a) (car b)) (symbol-list-equal? (cdr a) (cdr b))))
 ((or (pair? a) (pair? b)) #f) (else (eq? a b))))

(define (run-exercise)
  (list (symbol-list-equal? '(this is (a list)) '(this is (a list))) (symbol-list-equal? '(this is a list) '(this (is a) list))))
