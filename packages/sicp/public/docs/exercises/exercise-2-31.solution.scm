(define (tree-map f tree) (cond ((null? tree) '()) ((pair? tree) (cons (tree-map f (car tree)) (tree-map f (cdr tree)))) (else (f tree))))
(define (square-tree tree) (tree-map (lambda(x)(* x x)) tree))

(define (run-exercise)
  (square-tree '(1 (2 (3 4) 5) (6 7))))
