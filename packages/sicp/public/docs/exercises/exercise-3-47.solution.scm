(define (make-semaphore capacity)
 (if (< capacity 1) (error "Positive capacity required"))
 (let ((available capacity))
  ; Each message is an atomic operation in this single-threaded interpreter.
  (lambda(message)
   (case message ((try-acquire) (if (= available 0) #f (begin (set! available (- available 1)) #t)))
    ((release) (if (= available capacity) (error "Unmatched release") (set! available (+ available 1))))
    ((available) available) (else (error "Unknown semaphore message" message))))))

(define (run-exercise)
  (let ((s (make-semaphore 2))) (list (s 'try-acquire) (s 'try-acquire) (s 'try-acquire) (begin (s 'release) (s 'try-acquire)))))
