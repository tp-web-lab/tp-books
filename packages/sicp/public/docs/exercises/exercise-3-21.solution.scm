(define (make-queue)
 (let ((front '()) (rear '()))
  (lambda(message . args)
   (case message
    ((empty?) (null? front)) ((contents) (append front '()))
    ((front) (if (null? front) (error "Empty queue") (car front)))
    ((insert!) (let ((node (list (car args)))) (if (null? front) (set! front node) (set-cdr! rear node)) (set! rear node)))
    ((delete!) (if (null? front) (error "Empty queue") (begin (set! front (cdr front)) (if (null? front) (set! rear '())))))
    (else (error "Unknown queue message" message))))))
(define (print-queue q) (write (q 'contents)) (newline))

(define (run-exercise)
  (let ((q (make-queue))) (q 'insert! 'a) (q 'insert! 'b) (q 'delete!) (list (q 'front) (q 'contents))))
