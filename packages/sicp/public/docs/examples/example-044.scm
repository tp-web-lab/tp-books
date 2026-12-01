(define x (list (list 1 2) (list 3 4)))

;; fringe to be written by student

; Run the successive queries in the order shown in the book.
(define (run-example)
  (begin
  (let ((result (fringe x))) (if (not (eq? result #void)) (begin (write result) (newline))))
  (fringe (list x x))
)
)

; TP adaptation: Editable reference implementation supplied by TP for this exercise; not original book text.
(define (fringe tree)
  (cond ((null? tree) '())
        ((pair? tree) (append (fringe (car tree)) (fringe (cdr tree))))
        (else (list tree))))

