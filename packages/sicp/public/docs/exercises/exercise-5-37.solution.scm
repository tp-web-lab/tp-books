(load-project "/reference.scm")

(define (preserving regs seq1 seq2)
  (if (null? regs)
      (append-instruction-sequences seq1 seq2)
      (let ((first-reg (car regs)))
        (if #t
            (preserving (cdr regs)
             (make-instruction-sequence
              (list-union (list first-reg)
                          (registers-needed seq1))
              (list-difference (registers-modified seq1)
                               (list first-reg))
              (append `((save ,first-reg))
                      (statements seq1)
                      `((restore ,first-reg))))
             seq2)
            (preserving (cdr regs) seq1 seq2)))))
(define (compiled-value expression)
 (machine-value expression #t #f #f) (get-register-contents machine 'val))

(define (run-exercise)
  (compiled-value '((lambda(x)(* x x)) 7)))

(run-exercise)
