(define (square y) (* y y))

(define (square-tree tree) (tree-map square tree))

; Run the successive queries in the order shown in the book.
(define (run-example)
  (square-tree
 (list 1
       (list 2 (list 3 4) 5)
       (list 6 7)))
)

; TP adaptation: Editable reference implementation supplied by TP for this exercise; not original book text.
(define (tree-map f tree)
  (cond ((null? tree) '())
        ((pair? tree) (cons (tree-map f (car tree)) (tree-map f (cdr tree))))
        (else (f tree))))

