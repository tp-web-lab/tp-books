(define (make-table)
 (let ((root (vector #f #f '())))
  ; A trie node stores has-value?, value and child associations.
  (define (node keys create?)
   (let loop ((current root) (keys keys))
    (if (null? keys) current
     (let ((entry (assoc (car keys) (vector-ref current 2))))
      (cond (entry (loop (cdr entry) (cdr keys)))
       (create? (let ((child (vector #f #f '()))) (vector-set! current 2 (cons (cons (car keys) child) (vector-ref current 2))) (loop child (cdr keys))))
       (else #f))))))
  (lambda(message keys . values)
   (let ((n (node keys (eq? message 'insert!))))
    (case message ((lookup) (if (and n (vector-ref n 0)) (vector-ref n 1) #f))
     ((insert!) (vector-set! n 0 #t) (vector-set! n 1 (car values)))
     (else (error "Unknown message" message)))))))

(define (run-exercise)
  (let ((t (make-table))) (t 'insert! '(a) 1) (t 'insert! '(a b) 2) (list (t 'lookup '(a)) (t 'lookup '(a b)))))
