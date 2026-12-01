(define (count-pairs structure)
 (let ((seen (new WeakSet)))
  (define (walk x)
   (if (or (not (pair? x)) (seen.has x)) 0
    (begin (seen.add x) (+ 1 (walk (car x)) (walk (cdr x))))))
  (walk structure)))

(define (run-exercise)
  (let* ((a (cons 'a '())) (b (cons a a))) (set-cdr! a b) (count-pairs b)))
