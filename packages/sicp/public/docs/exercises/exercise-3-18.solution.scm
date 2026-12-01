(define (cycle? xs)
 (let ((seen (new WeakSet)))
  (let loop ((xs xs))
   (cond ((not (pair? xs)) #f) ((seen.has xs) #t) (else (seen.add xs) (loop (cdr xs)))))))

(define (run-exercise)
  (let ((x (list 1 2 3))) (list (cycle? x) (begin (set-cdr! (cddr x) x) (cycle? x)))))
