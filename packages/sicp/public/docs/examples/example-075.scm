(define (front-ptr queue) (car queue))

(define (empty-queue? queue) (null? (front-ptr queue)))

(define (set-front-ptr! queue item) (set-car! queue item))

(define (set-rear-ptr! queue item) (set-cdr! queue item))

(define (rear-ptr queue) (cdr queue))

(define (insert-queue! queue item)
  (let ((new-pair (cons item '())))
    (cond ((empty-queue? queue)
           (set-front-ptr! queue new-pair)
           (set-rear-ptr! queue new-pair)
           queue)
          (else
           (set-cdr! (rear-ptr queue) new-pair)
           (set-rear-ptr! queue new-pair)
           queue))))

(define (make-queue) (cons '() '()))

(define q1 (make-queue))

(define (delete-queue! queue)
  (cond ((empty-queue? queue)
         (error "DELETE! called with an empty queue" queue))
        (else
         (set-front-ptr! queue (cdr (front-ptr queue)))
         queue)))

(define (front-ptr queue) (car queue))

(define (rear-ptr queue) (cdr queue))

(define (set-front-ptr! queue item) (set-car! queue item))

(define (set-rear-ptr! queue item) (set-cdr! queue item))

; Run the successive queries in the order shown in the book.
(define (run-example)
  (begin
  (let ((result (insert-queue! q1 'a))) (if (not (eq? result #void)) (begin (write result) (newline))))
  (let ((result (insert-queue! q1 'b))) (if (not (eq? result #void)) (begin (write result) (newline))))
  (let ((result (delete-queue! q1))) (if (not (eq? result #void)) (begin (write result) (newline))))
  (delete-queue! q1)
)
)
