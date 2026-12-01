(define (attach-tag type value) (if (eq? type 'scheme-number) value (cons type value)))
(define (type-tag value) (cond ((number? value) 'scheme-number) ((pair? value) (car value)) (else (error "Invalid value" value))))
(define (contents value) (if (number? value) value (cdr value)))

(define (run-exercise)
  (list (type-tag 42) (contents 42) (attach-tag 'scheme-number 42)))
