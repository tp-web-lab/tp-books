; TP: evaluator objects hide cyclic environments; skip LIPS pair instrumentation for these acyclic runtime values.
#!no-cycle
#!no-promise


; Run the successive queries in the order shown in the book.
(define (run-example)
  (begin
  (let ((result (find-variable 'c '((y z) (a b c d e) (x y))))) (if (not (eq? result #void)) (begin (write result) (newline))))
  (let ((result (find-variable 'x '((y z) (a b c d e) (x y))))) (if (not (eq? result #void)) (begin (write result) (newline))))
  (find-variable 'w '((y z) (a b c d e) (x y)))
)
)

; TP adaptation: Editable reference implementation supplied by TP for this exercise; not original book text.
(define (find-variable variable environment)
  (define (scan frames depth)
    (if (null? frames) 'not-found
        (let search ((names (car frames)) (offset 0))
          (cond ((null? names) (scan (cdr frames) (+ depth 1)))
                ((eq? (car names) variable) (list depth offset))
                (else (search (cdr names) (+ offset 1)))))))
  (scan environment 0))

