(define or-gate-delay 5)
(define (logical-and a b) (if (and (= a 1) (= b 1)) 1 0))
(define (logical-or a b) (if (or (= a 1) (= b 1)) 1 0))
(define (or-gate a b output)
  (define (action)
    (let ((value (logical-or (get-signal a) (get-signal b))))
      (after-delay or-gate-delay (lambda () (set-signal! output value)))))
  (add-action! a action)
  (add-action! b action)
  'ok)

(define (call-each procedures)
  (if (null? procedures)
      'done
      (begin
        ((car procedures))
        (call-each (cdr procedures)))))

(define (make-wire)
  (let ((signal-value 0) (action-procedures '()))
    (define (set-my-signal! new-value)
      (if (not (= signal-value new-value))
          (begin (set! signal-value new-value)
            (call-each action-procedures))
            'done))
                
(define (accept-action-procedure! proc)
  (set! action-procedures (cons proc action-procedures))
  (proc))
               
(define (dispatch m)
  (cond ((eq? m 'get-signal) signal-value)
        ((eq? m 'set-signal!) set-my-signal!)
        ((eq? m 'add-action!) accept-action-procedure!)
        (else (error "Unknown operation -- WIRE" m))))
  dispatch))

(define a (make-wire))

(define b (make-wire))

(define d (make-wire))

(define (get-signal wire)
  (wire 'get-signal))

(define (segment-time s) (car s))

(define (make-queue) (cons '() '()))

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

(define (make-time-segment time queue)
  (cons time queue))

(define (segment-queue s) (cdr s))

(define (segments agenda) (cdr agenda))

(define (set-segments! agenda segments)
  (set-cdr! agenda segments))

(define (add-to-agenda! time action agenda)
  (define (belongs-before? segments)
    (or (null? segments)
        (< time (segment-time (car segments)))))
  (define (make-new-time-segment time action)
    (let ((q (make-queue)))
      (insert-queue! q action)
      (make-time-segment time q)))
  (define (add-to-segments! segments)
     (if (= (segment-time (car segments)) time)
         (insert-queue! (segment-queue (car segments))
                        action)
         (let ((rest (cdr segments)))
           (if (belongs-before? rest)
               (set-cdr!
                segments
                (cons (make-new-time-segment time action)
                      (cdr segments)))
               (add-to-segments! rest)))))
  (let ((segments (segments agenda)))
    (if (belongs-before? segments)
        (set-segments!
         agenda
         (cons (make-new-time-segment time action)
               segments))
        (add-to-segments! segments))))

(define (current-time agenda) (car agenda))

(define (make-agenda) (list 0))

(define the-agenda (make-agenda))

(define (after-delay delay action)
  (add-to-agenda! (+ delay (current-time the-agenda))
                  action
                  the-agenda))

(define and-gate-delay 3)

(define (set-signal! wire new-value)
  ((wire 'set-signal!) new-value))

(define (add-action! wire action-procedure)
  ((wire 'add-action!) action-procedure))

(define (and-gate a1 a2 output)
  (define (and-action-procedure)
    (let ((new-value
          (logical-and (get-signal a1) (get-signal a2))))
      (after-delay and-gate-delay
                   (lambda ()
                     (set-signal! output new-value)))))
  (add-action! a1 and-action-procedure)
  (add-action! a2 and-action-procedure)
  'ok)

(define c (make-wire))

(define (logical-not s)
  (cond ((= s 0) 1)
        ((= s 1) 0)
        (else (error "Invalid signal" s))))

(define inverter-delay 2)

(define (inverter input output)
  (define (invert-input)
    (let ((new-value (logical-not (get-signal input))))
      (after-delay inverter-delay
                   (lambda ()
                     (set-signal! output new-value)))))
  (add-action! input invert-input)
  'ok)

(define e (make-wire))

(define s (make-wire))

(define a (make-wire))
(define b (make-wire))
(define c (make-wire))
(define d (make-wire))
(define e (make-wire))
(define s (make-wire))

; Run the successive queries in the order shown in the book.
(define (run-example)
  (begin
  (let ((result (or-gate a b d))) (if (not (eq? result #void)) (begin (write result) (newline))))
  (let ((result (and-gate a b c))) (if (not (eq? result #void)) (begin (write result) (newline))))
  (let ((result (inverter c e))) (if (not (eq? result #void)) (begin (write result) (newline))))
  (and-gate d e s)
)
)
