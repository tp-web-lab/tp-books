(define (square y) (* y y))

(define nil '())

(define (square-list items)
  (define (iter things answer)
    (if (null? things)
        answer
        (iter (cdr things) 
              (cons (square (car things))
                    answer))))
  (iter items nil))

; TP adaptation: Editable reference implementation supplied by TP for this exercise; not original book text.
(define (square-list items) (map (lambda (x) (* x x)) items))

