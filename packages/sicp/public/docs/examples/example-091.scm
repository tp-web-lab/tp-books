; TP: evaluator objects hide cyclic environments; skip LIPS pair instrumentation for these acyclic runtime values.
#!no-cycle
#!no-promise
(define (stream-map f . streams)
  (if (null? (car streams)) '()
      (cons-stream (apply f (map stream-car streams))
                   (apply stream-map (cons f (map stream-cdr streams))))))
(define (partial-sums s)
  (define sums (cons-stream (stream-car s) (add-streams (stream-cdr s) sums)))
  sums)
(define (show-prefix stream count)
  (if (> count 0)
      (begin (write (stream-car stream)) (newline)
             (if (> count 1) (show-prefix (stream-cdr stream) (- count 1))
                 (display "...")))))

(define (add-streams s1 s2) (stream-map + s1 s2))

(define (stream-null? s) (null? s))

(define (stream-car stream) (car stream))

(define (stream-cdr stream) (force (cdr stream)))

(define (stream-for-each proc s)
  (if (stream-null? s)
      'done
      (begin (proc (stream-car s))
             (stream-for-each proc (stream-cdr s)))))

(define (display-line x)
  (newline)
  (display x))

(define (display-stream s)
  (stream-for-each display-line s))

(define the-empty-stream '())

(define-syntax cons-stream (syntax-rules () ((_ head tail) (cons head (delay tail)))))

(define (stream-map proc s)
  (if (stream-null? s)
      the-empty-stream
      (cons-stream (proc (stream-car s))
                   (stream-map proc (stream-cdr s)))))

(define (make-tableau transform s)
  (cons-stream s
               (make-tableau transform
                             (transform s))))

(define (accelerated-sequence transform s)
  (stream-map stream-car
              (make-tableau transform s)))

(define (stream-ref s n)
  (if (= n 0)
      (stream-car s)
      (stream-ref (stream-cdr s) (- n 1))))

(define (square x)
  (* x x))

; Restored from the supplied PDF, page 328.
(define (euler-transform s)
(let ((s0 (stream-ref s 0)) ; Sn–1
(s1 (stream-ref s 1)) ; Sn
(s2 (stream-ref s 2))) ; Sn+1
(cons-stream (- s2 (/ (square (- s2 s1))
(+ s0 (* -2 s1) s2)))
(euler-transform (stream-cdr s)))))

(define (scale-stream stream factor)
  (stream-map (lambda (x) (* x factor)) stream))

(define (pi-summands n)
  (cons-stream (/ 1.0 n)
               (stream-map - (pi-summands (+ n 2)))))

(define pi-stream
  (scale-stream (partial-sums (pi-summands 1)) 4))

(define (square x) (* x x))

(define (euler-transform s)
  (let ((s0 (stream-ref s 0))           ; $S_{n-1}$
        (s1 (stream-ref s 1))           ; $S_{n}$
        (s2 (stream-ref s 2)))          ; $S_{n+1}$
    (cons-stream (- s2 (/ (square (- s2 s1))
                          (+ s0 (* -2 s1) s2)))
                 (euler-transform (stream-cdr s)))))

(define (pi-summands n)
  (cons-stream (/ 1.0 n)
               (stream-map - (pi-summands (+ n 2)))))

(define pi-stream
  (scale-stream (partial-sums (pi-summands 1)) 4))

; Run the successive queries in the order shown in the book.
(define (run-example)
  (display-stream (accelerated-sequence euler-transform
                                      pi-stream))
)

; TP adaptation: Variadic stream-map and partial-sums; print only the finite prefix shown in the book, not an infinite stream.
(define (stream-map f . streams)
  (if (null? (car streams)) '()
      (cons-stream (apply f (map stream-car streams))
                   (apply stream-map (cons f (map stream-cdr streams))))))
(define (partial-sums s)
  (define sums (cons-stream (stream-car s) (add-streams (stream-cdr s) sums)))
  sums)
(define (show-prefix stream count)
  (if (> count 0)
      (begin (write (stream-car stream)) (newline)
             (if (> count 1) (show-prefix (stream-cdr stream) (- count 1))
                 (display "...")))))

(define (add-streams s1 s2) (stream-map + s1 s2))


; TP adaptation: Initialize the pi stream after installing partial-sums.
(define pi-stream (scale-stream (partial-sums (pi-summands 1)) 4))
