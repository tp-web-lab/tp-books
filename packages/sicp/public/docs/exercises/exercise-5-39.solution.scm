(load-project "/reference.scm")

(define (find-variable name environment)
 (let scan-frames ((frames environment) (depth 0))
  (if (null? frames) 'not-found
   (let scan-vars ((vars (car frames)) (offset 0))
    (cond ((null? vars) (scan-frames (cdr frames) (+ depth 1)))
     ((eq? name (car vars)) (list depth offset)) (else (scan-vars (cdr vars) (+ offset 1))))))))
(define (address-cell address environment)
 (list-tail (frame-values (list-ref environment (car address))) (cadr address)))
(define (lexical-address-lookup address environment)
 (let ((value (car (address-cell address environment))))
  (if (eq? value '*unassigned*) (error "Unassigned lexical variable" address) value)))
(define (lexical-address-set! address value environment)
 (set-car! (address-cell address environment) value))
((machine 'install-operations) (list (list 'lexical-address-lookup lexical-address-lookup) (list 'lexical-address-set! lexical-address-set!)))

(define (run-exercise)
  (let ((env (extend-environment '(x y) '(1 2) the-global-environment))) (lexical-address-set! '(0 1) 7 env) (lexical-address-lookup '(0 1) env)))

(run-exercise)
