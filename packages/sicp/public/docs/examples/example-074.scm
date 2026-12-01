(define x (cons 1 2))

; TP adaptation: Replay the mutation preceding this query in the book.
(define z (cons x x))
(set-car! (cdr z) 17)
