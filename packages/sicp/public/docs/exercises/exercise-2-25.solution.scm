(define first '(1 3 (5 7) 9))
(define second '((7)))
(define third '(1 (2 (3 (4 (5 (6 7)))))))

(define (run-exercise)
  (list (car (cdr (car (cdr (cdr first))))) (car (car second)) (cadr (cadr (cadr (cadr (cadr (cadr third))))))))
