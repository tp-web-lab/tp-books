; TP: evaluator objects hide cyclic environments; skip LIPS pair instrumentation for these acyclic runtime values.
#!no-cycle
#!no-promise
(define (first-denomination kinds-of-coins)
  (cond ((= kinds-of-coins 1) 1)
        ((= kinds-of-coins 2) 5)
        ((= kinds-of-coins 3) 10)
        ((= kinds-of-coins 4) 25)
        ((= kinds-of-coins 5) 50)))

(define (cc amount coin-values)
  (cond ((= amount 0) 1)
        ((or (< amount 0) (no-more? coin-values)) 0)
        (else
         (+ (cc amount
                (except-first-denomination coin-values))
            (cc (- amount
                   (first-denomination coin-values))
                coin-values)))))

(define us-coins (list 50 25 10 5 1))

;; first-denomination, except-first-denomination
;; and no-more? to be given by student

(define us-coins (list 50 25 10 5 1))

(define uk-coins (list 100 50 20 10 5 2 1))

; TP adaptation: Editable reference implementation supplied by TP for this exercise; not original book text.
(define (no-more? coins) (null? coins))
(define (first-denomination coins) (car coins))
(define (except-first-denomination coins) (cdr coins))
; TP reference solution: same recurrence, memoized for this integral coin set.
(define (cc amount coins)
  (let* ((width (+ amount 1)) (cache (make-vector (* width (+ (length coins) 1)) #f)))
    (define (count remaining values)
      (cond ((= remaining 0) 1)
            ((or (< remaining 0) (null? values)) 0)
            (else
             (let* ((key (+ remaining (* width (length values)))) (cached (vector-ref cache key)))
               (if cached cached
                   (let ((value (+ (count remaining (cdr values)) (count (- remaining (car values)) values))))
                     (vector-set! cache key value) value))))))
    (count amount coins)))

