(define (cycle? xs)
 (let loop ((slow xs) (fast xs))
  (if (or (not (pair? fast)) (not (pair? (cdr fast)))) #f
   (let ((s (cdr slow)) (f (cddr fast))) (or (eq? s f) (loop s f))))))

(define (run-exercise)
  (let ((x (list 1 2 3))) (list (cycle? x) (begin (set-cdr! (cddr x) x) (cycle? x)))))
