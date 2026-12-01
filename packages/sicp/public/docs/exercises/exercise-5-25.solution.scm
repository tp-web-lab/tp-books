(load-project "/reference.scm")

(define (make-machine-thunk exp env)
 (let ((forced #f) (value #f))
  (lambda(message . args)
   (case message ((tag) 'machine-thunk) ((forced?) forced) ((value) value) ((expression) exp) ((environment) env)
    ((remember!) (set! value (car args)) (set! forced #t) (set! exp #f) (set! env #f))))))
(define (machine-thunk? value) (and (procedure? value) (eq? (value 'tag) 'machine-thunk)))
(define (thunk-forced? value) (and (machine-thunk? value) (value 'forced?)))
(define (thunk-value value) (value 'value))
(define (thunk-exp value) (value 'expression))
(define (thunk-env value) (value 'environment))
(define (remember-thunk! thunk value) (thunk 'remember! value))
(define (delay-arguments operands env) (map (lambda(exp)(make-machine-thunk exp env)) operands))
((machine 'install-operations) (list (list 'machine-thunk? machine-thunk?) (list 'thunk-forced? thunk-forced?) (list 'thunk-value thunk-value) (list 'thunk-exp thunk-exp) (list 'thunk-env thunk-env) (list 'remember-thunk! remember-thunk!) (list 'delay-arguments delay-arguments)))
(define evaluator-instructions (assemble '(
(assign continue (label machine-finished))
(goto (label actual-value))
eval-dispatch
(test (op self-evaluating?) (reg exp))
(branch (label ev-self-eval))
(test (op variable?) (reg exp))
(branch (label ev-variable))
(test (op quoted?) (reg exp))
(branch (label ev-quoted))
(test (op assignment?) (reg exp))
(branch (label ev-assignment))
(test (op definition?) (reg exp))
(branch (label ev-definition))
(test (op if?) (reg exp))
(branch (label ev-if))
(test (op lambda?) (reg exp))
(branch (label ev-lambda))
(test (op begin?) (reg exp))
(branch (label ev-begin))
(test (op application?) (reg exp))
(branch (label ev-application))
(goto (label unknown-expression-type))
ev-self-eval
(assign val (reg exp))
(goto (reg continue))
ev-variable
(assign val (op lookup-variable-value) (reg exp) (reg env))
(goto (reg continue))
ev-quoted
(assign val (op text-of-quotation) (reg exp))
(goto (reg continue))
ev-lambda
(assign unev (op lambda-parameters) (reg exp))
(assign exp (op lambda-body) (reg exp))
(assign val (op make-procedure)
(reg unev) (reg exp) (reg env))
(goto (reg continue))
ev-application
  (save continue)
  (save env)
  (assign unev (op operands) (reg exp))
  (save unev)
  (assign exp (op operator) (reg exp))
  (assign continue (label ev-appl-did-operator))
  (goto (label actual-value))
ev-appl-did-operator
  (restore unev)                  ; the operands
  (restore env)
  (assign argl (op empty-arglist))
  (assign proc (reg val))
  (test (op compound-procedure?) (reg proc))
  (branch (label lazy-compound-arguments))         ; the operator
  (test (op no-operands?) (reg unev))
  (branch (label apply-dispatch))
  (save proc)
ev-appl-operand-loop
  (save argl)
  (assign exp (op first-operand) (reg unev))
  (test (op last-operand?) (reg unev))
  (branch (label ev-appl-last-arg))
  (save env)
  (save unev)
  (assign continue (label ev-appl-accumulate-arg))
  (goto (label actual-value))
ev-appl-accumulate-arg
  (restore unev)
  (restore env)
  (restore argl)
  (assign argl (op adjoin-arg) (reg val) (reg argl))
  (assign unev (op rest-operands) (reg unev))
  (goto (label ev-appl-operand-loop))
ev-appl-last-arg
  (assign continue (label ev-appl-accum-last-arg))
  (goto (label actual-value))
ev-appl-accum-last-arg
  (restore argl)
  (assign argl (op adjoin-arg) (reg val) (reg argl))
  (restore proc)
  (goto (label apply-dispatch))
apply-dispatch
  (test (op primitive-procedure?) (reg proc))
  (branch (label primitive-apply))
  (test (op compound-procedure?) (reg proc))  
  (branch (label compound-apply))
  (test (op compiled-procedure?) (reg proc))  
  (branch (label compiled-apply))
  (goto (label unknown-procedure-type))

compiled-apply
  (restore continue)
  (assign val (op compiled-procedure-entry) (reg proc))
  (goto (reg val))
primitive-apply
  (assign val (op apply-primitive-procedure)
              (reg proc)
              (reg argl))
  (restore continue)
  (goto (reg continue))
compound-apply
  (assign unev (op procedure-parameters) (reg proc))
  (assign env (op procedure-environment) (reg proc))
  (assign env (op extend-environment)
              (reg unev) (reg argl) (reg env))
  (assign unev (op procedure-body) (reg proc))
  (goto (label ev-sequence))
ev-begin
  (assign unev (op begin-actions) (reg exp))
  (save continue)
  (goto (label ev-sequence))
ev-sequence
  (assign exp (op first-exp) (reg unev))
  (test (op last-exp?) (reg unev))
  (branch (label ev-sequence-last-exp))
  (save unev)
  (save env)
  (assign continue (label ev-sequence-continue))
  (goto (label eval-dispatch))
ev-sequence-continue
  (restore env)
  (restore unev)
  (assign unev (op rest-exps) (reg unev))
  (goto (label ev-sequence))
ev-sequence-last-exp
  (restore continue)
  (goto (label eval-dispatch))
ev-if
(save exp)                    ; save expression for later
(save env)
(save continue)
(assign continue (label ev-if-decide))
(assign exp (op if-predicate) (reg exp))
(goto (label actual-value))  ; force the predicate
ev-if-decide
(restore continue)
(restore env)
(restore exp)
(test (op true?) (reg val))
(branch (label ev-if-consequent))
ev-if-alternative
(assign exp (op if-alternative) (reg exp))
(goto (label eval-dispatch))
ev-if-consequent
(assign exp (op if-consequent) (reg exp))
(goto (label eval-dispatch))
ev-assignment
(assign unev (op assignment-variable) (reg exp))
(save unev)                   ; save variable for later
(assign exp (op assignment-value) (reg exp))
(save env)
(save continue)
(assign continue (label ev-assignment-1))
(goto (label eval-dispatch))  ; evaluate the assignment value
ev-assignment-1
(restore continue)
(restore env)
(restore unev)
(perform
(op set-variable-value!) (reg unev) (reg val) (reg env))
(assign val (const ok))
(goto (reg continue))
ev-definition
(assign unev (op definition-variable) (reg exp))
(save unev)                   ; save variable for later
(assign exp (op definition-value) (reg exp))
(save env)
(save continue)
(assign continue (label ev-definition-1))
(goto (label eval-dispatch))  ; evaluate the definition value
ev-definition-1
(restore continue)
(restore env)
(restore unev)
(perform
(op define-variable!) (reg unev) (reg val) (reg env))
(assign val (const ok))
(goto (reg continue))
actual-value
(save continue) (assign continue (label force-dispatch)) (goto (label eval-dispatch))
force-dispatch
(restore continue)
force-loop
(test (op thunk-forced?) (reg val)) (branch (label already-forced))
(test (op machine-thunk?) (reg val)) (branch (label force-thunk))
(goto (reg continue))
already-forced
(assign val (op thunk-value) (reg val)) (goto (label force-loop))
force-thunk
(save continue) (assign unev (reg val)) (save unev)
(assign exp (op thunk-exp) (reg val)) (assign env (op thunk-env) (reg val))
(assign continue (label remember-value)) (goto (label actual-value))
remember-value
(restore unev) (perform (op remember-thunk!) (reg unev) (reg val))
(restore continue) (goto (reg continue))
lazy-compound-arguments
(assign argl (op delay-arguments) (reg unev) (reg env)) (goto (label compound-apply))
unknown-expression-type
unknown-procedure-type
(perform (op machine-error))
machine-finished
) machine))
(define (interpreted-value expression) (machine-value expression #f #f #f) (get-register-contents machine 'val))

(define (run-exercise)
  (interpreted-value '(begin (define (try a b) (if (= a 0) 1 b)) (try 0 (/ 1 0)))))

(run-exercise)
