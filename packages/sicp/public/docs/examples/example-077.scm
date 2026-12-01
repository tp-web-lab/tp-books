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

(define (add-action! wire action-procedure)
  ((wire 'add-action!) action-procedure))

(define (current-time agenda) (car agenda))

(define (make-agenda) (list 0))

(define the-agenda (make-agenda))

(define (get-signal wire)
  (wire 'get-signal))

(define (probe name wire)
  (add-action! wire
               (lambda ()
                 (newline)
                 (display name)
                 (display " ")
                 (display (current-time the-agenda))
                 (display "  New-value = ")
                 (display (get-signal wire)))))

(define (segments agenda) (cdr agenda))

(define (make-agenda) (list 0))
                
(define (current-time agenda) (car agenda))
                
(define (set-current-time! agenda time)
  (set-car! agenda time))
                
(define (segments agenda) (cdr agenda))
                
(define (set-segments! agenda segments)
  (set-cdr! agenda segments))
                
(define (first-segment agenda) (car (segments agenda)))
                
(define (rest-segments agenda) (cdr (segments agenda)))

(define the-agenda (make-agenda))
(define inverter-delay 2)
(define and-gate-delay 3)
(define or-gate-delay 5)

(define (get-signal wire)
  (wire 'get-signal))
                
(define (set-signal! wire new-value)
  ((wire 'set-signal!) new-value))
                

(define (add-action! wire action-procedure)
  ((wire 'add-action!) action-procedure))

(define input-1 (make-wire))

(define input-2 (make-wire))

(define sum (make-wire))

(define carry (make-wire))

; Run the successive queries in the order shown in the book.
(define (run-example)
  (begin
  (let ((result (probe 'sum sum))) (if (not (eq? result #void)) (begin (write result) (newline))))
  (probe 'carry carry)
)
)
