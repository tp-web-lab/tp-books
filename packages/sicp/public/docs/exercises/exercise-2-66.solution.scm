(define (lookup key tree)
 (if (null? tree) #f (let ((record (car tree)))
  (cond ((= key (car record)) record) ((< key (car record)) (lookup key (cadr tree))) (else (lookup key (caddr tree)))))))

(define (run-exercise)
  (lookup 3 '((2 . b) ((1 . a) () ()) ((3 . c) () ()))))
