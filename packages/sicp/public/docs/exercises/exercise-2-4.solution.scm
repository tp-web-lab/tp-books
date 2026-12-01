(define (procedural-cons x y) (lambda(selector)(selector x y)))
(define (procedural-car p) (p (lambda(x y)x)))
(define (procedural-cdr p) (p (lambda(x y)y)))

(define (run-exercise)
  (list (procedural-car (procedural-cons 'a 'b)) (procedural-cdr (procedural-cons 'a 'b))))
