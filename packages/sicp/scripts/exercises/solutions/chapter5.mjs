import {readFileSync} from 'node:fs';
import {solution} from './registry.mjs';
const s=(n,c,q,e)=>solution('5.'+n,c,q,e,{reference:'machine'});
const instrumentation=readFileSync(new URL('machine.scm',import.meta.url),'utf8');
const ops=`(define arithmetic-operations (list (list '+ +) (list '- -) (list '* *) (list '/ /) (list (string->symbol ">") >) (list '< <) (list '= =) (list 'abs abs)))`;
const factorial=`'( (assign product (const 1)) (assign counter (const 1))
 loop (test (op >) (reg counter) (reg n)) (branch (label done))
 (assign product (op *) (reg product) (reg counter))
 (assign counter (op +) (reg counter) (const 1)) (goto (label loop)) done)`;
s(2,instrumentation+ops+`\n(define m (make-instrumented-machine arithmetic-operations ${factorial}))`, "(begin (m 'set 'n 5) (m 'start) (m 'get 'product))",'120');
s(3,instrumentation+ops+`
(define m (make-instrumented-machine arithmetic-operations
 '((assign guess (const 1.0))
  loop (assign t (op *) (reg guess) (reg guess)) (assign t (op -) (reg t) (reg x))
  (assign t (op abs) (reg t)) (test (op <) (reg t) (const 0.000001)) (branch (label done))
  (assign t (op /) (reg x) (reg guess)) (assign guess (op +) (reg guess) (reg t))
  (assign guess (op /) (reg guess) (const 2.0)) (goto (label loop)) done)))`, "(begin (m 'set 'x 9) (m 'start) (< (abs (- (m 'get 'guess) 3)) 1e-6))",'#t');
const exptControllers=`(define recursive-expt
 '((assign continue (label done))
 loop (test (op =) (reg n) (const 0)) (branch (label base))
 (save continue) (save n) (assign n (op -) (reg n) (const 1))
 (assign continue (label after)) (goto (label loop))
 after (restore n) (restore continue) (assign val (op *) (reg b) (reg val)) (goto (reg continue))
 base (assign val (const 1)) (goto (reg continue)) done))
(define iterative-expt
 '((assign val (const 1)) loop (test (op =) (reg n) (const 0)) (branch (label done))
 (assign val (op *) (reg val) (reg b)) (assign n (op -) (reg n) (const 1)) (goto (label loop)) done))
(define (test-expt controller n)
 (let ((m (make-instrumented-machine arithmetic-operations controller)))
  (m 'set 'b 2) (m 'set 'n n) (m 'start) (list (m 'get 'val) (m 'statistics))))`;
for(const n of [4,7])s(n,instrumentation+ops+exptControllers, '(list (test-expt recursive-expt 5) (test-expt iterative-expt 5) (test-expt recursive-expt 0))','((32 (10 10 0)) (32 (0 0 0)) (1 (0 0 0)))');
s(6,instrumentation+ops+`
(define m (make-instrumented-machine arithmetic-operations
 '((assign continue (label done))
 fib-loop (test (op <) (reg n) (const 2)) (branch (label immediate))
 (save continue) (assign continue (label after-first)) (save n)
 (assign n (op -) (reg n) (const 1)) (goto (label fib-loop))
 after-first (restore n) (assign n (op -) (reg n) (const 2))
 ; continue is still on the stack: no restore/save pair here.
 (assign continue (label after-second)) (save val) (goto (label fib-loop))
 after-second (assign n (reg val)) (restore val) (restore continue)
 (assign val (op +) (reg val) (reg n)) (goto (reg continue))
 immediate (assign val (reg n)) (goto (reg continue)) done)))`, "(begin (m 'set 'n 8) (m 'start) (m 'get 'val))",'21');
s(8,instrumentation+ops, `(try (make-instrumented-machine arithmetic-operations '(same (assign x (const 1)) same (assign x (const 2)))) (catch (e) #t))`,'#t');
s(9,instrumentation+ops, `(try (let ((m (make-instrumented-machine arithmetic-operations '(start (assign x (op +) (label start) (const 1)))))) (m 'start)) (catch (e) #t))`,'#t');
s(10,instrumentation+ops+`
; New syntax: (set register source...), (jump destination), (push register), (pop register).
(define (translate-controller controller)
 (map (lambda(i)
  (if (symbol? i) i
   (cons (case (car i) ((set) 'assign) ((jump) 'goto) ((push) 'save) ((pop) 'restore) (else (car i))) (cdr i)))) controller))`, `(let ((m (make-instrumented-machine arithmetic-operations (translate-controller '((set x (const 3)) (push x) (set x (const 9)) (pop x) (jump (label done)) done))))) (m 'start) (m 'get 'x))`,'3');
s(11,instrumentation+ops+`
(define controller '((assign x (const 1)) (assign y (const 2)) (save x) (save y) (restore x) (restore y)))`, `(let ((m (make-instrumented-machine arithmetic-operations controller 'per-register))) (m 'start) (list (m 'get 'x) (m 'get 'y) (try ((make-instrumented-machine arithmetic-operations controller 'checked) 'start) (catch (e) 'mismatch))))`,'(1 2 mismatch)');
s(12,instrumentation+ops+`
(define m (make-instrumented-machine arithmetic-operations '((assign continue (label done)) (assign x (const 1)) (save x) (restore x) (goto (reg continue)) done)))`, `(list (cdr (assq 'entry-registers (m 'analysis))) (cdr (assq 'stack-registers (m 'analysis))))`,'((continue) (x))');
s(13,instrumentation+ops, `(let ((m (make-instrumented-machine arithmetic-operations '((assign new-register (const 42)))))) (m 'start) (m 'get 'new-register))`,'42');
const recursiveFact=`'( (assign continue (label done))
 fact-loop (test (op =) (reg n) (const 1)) (branch (label base))
 (save continue) (save n) (assign n (op -) (reg n) (const 1))
 (assign continue (label after)) (goto (label fact-loop))
 after (restore n) (restore continue) (assign val (op *) (reg n) (reg val)) (goto (reg continue))
 base (assign val (const 1)) (goto (reg continue)) done)`;
s(14,instrumentation+ops+`
(define (factorial-statistics n)
 (let ((m (make-instrumented-machine arithmetic-operations ${recursiveFact})))
  (m 'set 'n n) (m 'start) (list (m 'get 'val) (m 'statistics))))`, '(map factorial-statistics (list 1 3 5))','((1 (0 0 0)) (6 (4 4 0)) (120 (8 8 0)))');
s(15,instrumentation+ops+`\n(define m (make-instrumented-machine arithmetic-operations ${factorial}))`, `(begin (m 'set 'n 3) (m 'start) (let ((n (m 'instruction-count))) (m 'reset-count) (list n (m 'instruction-count))))`,'(19 0)');
for(const n of [16,17,18])s(n,instrumentation+ops+`
(define m (make-instrumented-machine arithmetic-operations '(first second (assign x (const 1)) (assign x (op +) (reg x) (const 2)))))
${n===18?"(m 'trace-register 'x)":"(m 'trace #t)"}`, `(begin (m 'start) (m 'get 'x))`, n===18?'(x *unassigned* -> 1)\n(x 1 -> 3)\n3':'first\nsecond\n(assign x (const 1))\n(assign x (op +) (reg x) (const 2))\n3');
s(19,instrumentation+ops+`\n(define m (make-instrumented-machine arithmetic-operations '(start (assign x (const 1)) (assign x (const 2)))))`, `(begin (m 'breakpoint 'start 2) (let ((state (m 'start))) (list state (m 'get 'x) (m 'proceed) (m 'get 'x))))`,'(break 1 done 2)');
s(21,instrumentation+`
(define operations (list (list 'null? null?) (list 'pair? pair?) (list 'car car) (list 'cdr cdr) (list '+ +)))
(define m (make-instrumented-machine operations
 '((assign continue (label done))
 loop (test (op null?) (reg tree)) (branch (label empty))
 (test (op pair?) (reg tree)) (branch (label pair))
 (assign val (const 1)) (goto (reg continue))
 empty (assign val (const 0)) (goto (reg continue))
 pair (save continue) (save tree) (assign tree (op car) (reg tree))
 (assign continue (label after-car)) (goto (label loop))
 after-car (restore tree) (assign tree (op cdr) (reg tree)) (save val)
 (assign continue (label after-cdr)) (goto (label loop))
 after-cdr (assign temp (reg val)) (restore val) (restore continue)
 (assign val (op +) (reg val) (reg temp)) (goto (reg continue)) done)))`, `(begin (m 'set 'tree '((1 2) (3 (4)))) (m 'start) (m 'get 'val))`,'4');
s(22,instrumentation+`
(define operations (list (list 'null? null?) (list 'car car) (list 'cdr cdr) (list 'cons cons) (list 'set-cdr! set-cdr!)))
(define append-controller
 '((assign continue (label done))
 loop (test (op null?) (reg x)) (branch (label base))
 (save continue) (assign temp (op car) (reg x)) (save temp) (assign x (op cdr) (reg x))
 (assign continue (label after)) (goto (label loop))
 after (restore temp) (restore continue) (assign val (op cons) (reg temp) (reg val)) (goto (reg continue))
 base (assign val (reg y)) (goto (reg continue)) done))
(define append!-controller
 '((assign val (reg x)) (test (op null?) (reg x)) (branch (label empty))
 loop (assign temp (op cdr) (reg x)) (test (op null?) (reg temp)) (branch (label join))
 (assign x (reg temp)) (goto (label loop))
 join (perform (op set-cdr!) (reg x) (reg y)) (goto (label done))
 empty (assign val (reg y)) done))
(define (try-append controller)
 (let ((m (make-instrumented-machine operations controller)))
  (m 'set 'x (list 1 2)) (m 'set 'y (list 3 4)) (m 'start) (m 'get 'val)))`, '(list (try-append append-controller) (try-append append!-controller))','((1 2 3 4) (1 2 3 4))');
import {bookSnippet} from '../../evaluator-programs.mjs';
const runCompiled=`(define (compiled-value expression)
 (machine-value expression #t #f #f) (get-register-contents machine 'val))`;
s(36,`
(define (construct-arglist operand-codes)
 (define (collect codes)
  (if (null? codes) (empty-instruction-sequence)
   (preserving '(env)
    (preserving '(argl) (car codes)
     (make-instruction-sequence '(val argl) '(argl)
      '((assign argl (op adjoin-arg) (reg val) (reg argl)))))
    (collect (cdr codes)))))
 (append-instruction-sequences (make-instruction-sequence '() '(argl) '((assign argl (const ())))) (collect operand-codes)))
`+runCompiled, "(compiled-value '(begin (define counter 0) (list (begin (set! counter (+ counter 1)) counter) (begin (set! counter (+ counter 1)) counter))))",'(1 2)');
s(37,bookSnippet('preserving').replace(/\(and \(needs-register\? seq2 first-reg\)\s*\(modifies-register\? seq1 first-reg\)\)/,'#t')+'\n'+runCompiled, "(compiled-value '((lambda(x)(* x x)) 7))",'49');
const lexical=`(define (find-variable name environment)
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
((machine 'install-operations) (list (list 'lexical-address-lookup lexical-address-lookup) (list 'lexical-address-set! lexical-address-set!)))`;
s(39,lexical, "(let ((env (extend-environment '(x y) '(1 2) the-global-environment))) (lexical-address-set! '(0 1) 7 env) (lexical-address-lookup '(0 1) env))",'7');
s(41,lexical, "(list (find-variable 'x '((a b) (x y))) (find-variable 'x '((x) (x y))) (find-variable 'z '((x))))",'((1 0) (0 0) not-found)');
const cenv=lexical+`
(define compile-time-environment '())
(define environment-trace '())
(define original-compile-lambda-body compile-lambda-body)
(define (compile-lambda-body exp entry)
 (let ((old compile-time-environment))
  (dynamic-wind
   (lambda()(set! compile-time-environment (cons (lambda-parameters exp) old)) (set! environment-trace (cons compile-time-environment environment-trace)))
   (lambda()(original-compile-lambda-body exp entry))
   (lambda()(set! compile-time-environment old)))))`;
s(40,cenv+runCompiled, "(list (compiled-value '((lambda(x)((lambda(y)(+ x y)) 3)) 4)) (reverse environment-trace))",'(7 (((x)) ((y) (x))))');
const lexicalCompiler=cenv+`
(define original-compile-variable compile-variable)
(define (compile-variable exp target linkage)
 (let ((address (find-variable exp compile-time-environment)))
  (if (eq? address 'not-found) (original-compile-variable exp target linkage)
   (end-with-linkage linkage (make-instruction-sequence '(env) (list target)
    (list (list 'assign target '(op lexical-address-lookup) (list 'const address) '(reg env))))))))
(define original-compile-assignment compile-assignment)
(define (compile-assignment exp target linkage)
 (let ((address (find-variable (assignment-variable exp) compile-time-environment)))
  (if (eq? address 'not-found) (original-compile-assignment exp target linkage)
   (end-with-linkage linkage
    (preserving '(env) (compile (assignment-value exp) 'val 'next)
     (make-instruction-sequence '(env val) (list target)
      (list (list 'perform '(op lexical-address-set!) (list 'const address) '(reg val) '(reg env)) (list 'assign target '(const ok)))))))))`;
s(42,lexicalCompiler+runCompiled, "(compiled-value '((lambda(x)((lambda(y)(set! x (+ x y)) x) 3)) 4))",'7');
const scanDefinitions=`(define (scan-definitions body)
 (let ((definitions (filter definition? body)) (other (filter (lambda(e)(not (definition? e))) body)))
  (if (null? definitions) body
   (list (cons (make-lambda (map definition-variable definitions)
    (append (map (lambda(d)(list 'set! (definition-variable d) (definition-value d))) definitions) other))
    (map (lambda(d) '(quote *unassigned*)) definitions))))))
(define before-scan-lambda compile-lambda-body)
(define (compile-lambda-body exp entry)
 (before-scan-lambda (make-lambda (lambda-parameters exp) (scan-definitions (lambda-body exp))) entry))`;
s(43,lexicalCompiler+scanDefinitions+runCompiled, "(compiled-value '((lambda(n)(define (even n)(if (= n 0) true (odd (- n 1)))) (define (odd n)(if (= n 0) false (even (- n 1)))) (even n)) 8))",'#t');
const openCode=`((machine 'allocate-register) 'arg1)
((machine 'allocate-register) 'arg2)
((machine 'install-operations) (list (list '+ +) (list '- -) (list '* *) (list '= =)))
(define original-compile compile)
(define (compile exp target linkage)
 (if (and (pair? exp) (memq (car exp) '(+ - * =)) (= (length exp) 3) (eq? (find-variable (car exp) compile-time-environment) 'not-found))
  (end-with-linkage linkage
   (preserving '(env continue)
    (compile (cadr exp) 'arg1 'next)
    (preserving '(arg1)
     (compile (caddr exp) 'arg2 'next)
     (make-instruction-sequence '(arg1 arg2) (list target)
      (list (list 'assign target (list 'op (car exp)) '(reg arg1) '(reg arg2)))))))
  (original-compile exp target linkage)))`;
s(38,lexicalCompiler+openCode+runCompiled, "(compiled-value '(* (+ 2 3) (- 9 2)))",'35');
s(44,lexicalCompiler+openCode+runCompiled, "(compiled-value '((lambda(+)(+ 7 2)) (lambda(a b)(- a b))))",'5');
s(48,runCompiled+`
(define (compile-and-run expression) (compiled-value expression))`, "(begin (compile-and-run '(define (square x)(* x x))) (compile-and-run '(square 9)))",'81');
s(49,runCompiled+`
(define (read-compile-execute-print)
 (let loop ()
  (let ((expression (read)))
   (if (not (eof-object? expression)) (begin (write (compiled-value expression)) (newline) (loop))))))
(define (compile-session expressions) (map compiled-value expressions))`, "(compile-session '((define (double x)(+ x x)) (double 21) (double 3)))",'(ok 42 6)');
const machineSource=readFileSync(new URL('../../../public/docs/exercises/reference-machine.scm',import.meta.url),'utf8');
const controller=machineSource.split("(define evaluator-instructions (assemble '(")[1].split(') machine))')[0];
const installController=text=>`\n(define evaluator-instructions (assemble '(\n${text}\n) machine))\n(define (interpreted-value expression) (machine-value expression #f #f #f) (get-register-contents machine 'val))`;
const derived=`(define (let? exp) (tagged-list? exp 'let))
(define (let->combination exp) (cons (make-lambda (map car (cadr exp)) (cddr exp)) (map cadr (cadr exp))))
(define (derived? exp) (or (cond? exp) (let? exp)))
(define (expand-derived exp) (if (cond? exp) (cond->if exp) (let->combination exp)))
((machine 'install-operations) (list (list 'derived? derived?) (list 'expand-derived expand-derived)))`;
s(23,derived+installController(controller.replace('(test (op application?)', '(test (op derived?) (reg exp))\n(branch (label ev-derived))\n(test (op application?)').replace('unknown-expression-type\nunknown-procedure-type', 'ev-derived\n(assign exp (op expand-derived) (reg exp))\n(goto (label eval-dispatch))\nunknown-expression-type\nunknown-procedure-type')), "(interpreted-value '(let ((x 3)) (cond ((> x 2) (* x x)) (else 0))))",'9');
const condController=`ev-cond
(assign unev (op cond-clauses) (reg exp))
ev-cond-loop
(test (op null?) (reg unev)) (branch (label ev-cond-empty))
(assign exp (op car) (reg unev))
(test (op cond-else-clause?) (reg exp)) (branch (label ev-cond-body))
(save continue) (save env) (save unev)
(assign exp (op cond-predicate) (reg exp))
(assign continue (label ev-cond-decide)) (goto (label eval-dispatch))
ev-cond-decide
(restore unev) (restore env) (restore continue)
(test (op true?) (reg val)) (branch (label ev-cond-body))
(assign unev (op cdr) (reg unev)) (goto (label ev-cond-loop))
ev-cond-body
(assign exp (op car) (reg unev)) (assign unev (op cond-actions) (reg exp))
(save continue) (goto (label ev-sequence))
ev-cond-empty
(assign val (const #f)) (goto (reg continue))
`;
s(24,`((machine 'install-operations) (list (list 'cond? cond?) (list 'cond-clauses cond-clauses) (list 'cond-else-clause? cond-else-clause?) (list 'cond-predicate cond-predicate) (list 'cond-actions cond-actions) (list 'null? null?) (list 'car car) (list 'cdr cdr)))`+installController(controller.replace('(test (op application?)','(test (op cond?) (reg exp))\n(branch (label ev-cond))\n(test (op application?)').replace('unknown-expression-type\nunknown-procedure-type',condController+'unknown-expression-type\nunknown-procedure-type')), "(interpreted-value '(cond ((= 1 2) 9) ((= 3 3) 42) (else 0)))",'42');
const thunkSupport=`(define (make-machine-thunk exp env)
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
((machine 'install-operations) (list (list 'machine-thunk? machine-thunk?) (list 'thunk-forced? thunk-forced?) (list 'thunk-value thunk-value) (list 'thunk-exp thunk-exp) (list 'thunk-env thunk-env) (list 'remember-thunk! remember-thunk!) (list 'delay-arguments delay-arguments)))`;
const forceController=`actual-value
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
`;
let lazyController=controller.replace('eval-dispatch\n', '(goto (label actual-value))\neval-dispatch\n');
lazyController=lazyController.replace(/ev-application\n[\s\S]*?(?=apply-dispatch\n)/,match=>match.replaceAll('(goto (label eval-dispatch))','(goto (label actual-value))').replace('(assign proc (reg val))','(assign proc (reg val))\n  (test (op compound-procedure?) (reg proc))\n  (branch (label lazy-compound-arguments))'));
lazyController=lazyController.replace('(goto (label eval-dispatch))  ; evaluate the predicate','(goto (label actual-value))  ; force the predicate');
lazyController=lazyController.replace('unknown-expression-type\nunknown-procedure-type',forceController+'unknown-expression-type\nunknown-procedure-type');
s(25,thunkSupport+installController(lazyController), "(interpreted-value '(begin (define (try a b) (if (= a 0) 1 b)) (try 0 (/ 1 0))))",'1');
s(28,installController(controller.replace(/ev-sequence-last-exp\n\s*\(restore continue\)\s*\(goto \(label eval-dispatch\)\)/,'ev-sequence-last-exp\n(assign continue (label ev-sequence-return))\n(goto (label eval-dispatch))\nev-sequence-return\n(restore continue)\n(goto (reg continue))')), "(interpreted-value '(begin (define (iter n p) (if (= n 0) p (iter (- n 1) (* n p)))) (iter 5 1)))",'120');
s(30,`(define (safe-lookup name env) (try (lookup-variable-value name env) (catch (error) (list 'evaluation-error "Unbound variable" name))))
(define (safe-primitive proc arguments) (try (apply-primitive-procedure proc arguments) (catch (error) (list 'evaluation-error "Invalid primitive arguments" arguments))))
(define (evaluation-error? value) (and (pair? value) (eq? (car value) 'evaluation-error)))
((machine 'install-operations) (list (list 'safe-lookup safe-lookup) (list 'safe-primitive safe-primitive) (list 'evaluation-error? evaluation-error?)))`+
installController(controller.replace('(op lookup-variable-value)', '(op safe-lookup)').replace('(assign val (op safe-lookup) (reg exp) (reg env))', '(assign val (op safe-lookup) (reg exp) (reg env))\n(test (op evaluation-error?) (reg val))\n(branch (label evaluation-error-handler))').replace('(op apply-primitive-procedure)', '(op safe-primitive)').replace('(reg argl))\n  (restore continue)', '(reg argl))\n  (test (op evaluation-error?) (reg val))\n  (branch (label evaluation-error-handler))\n  (restore continue)').replace('unknown-expression-type\nunknown-procedure-type','evaluation-error-handler\n(perform (op initialize-stack))\n(goto (label machine-finished))\nunknown-expression-type\nunknown-procedure-type')), "(list (car (interpreted-value 'missing-variable)) (interpreted-value '(+ 2 3)))",'(evaluation-error 5)');
let fastOperator=controller.replace('ev-application\n  (save continue)\n  (save env)\n  (assign unev (op operands) (reg exp))\n  (save unev)\n  (assign exp (op operator) (reg exp))', 'ev-application\n  (save continue)\n  (assign unev (op operands) (reg exp))\n  (assign exp (op operator) (reg exp))\n  (test (op variable?) (reg exp))\n  (branch (label ev-variable-operator))\n  (save env)\n  (save unev)');
fastOperator=fastOperator.replace('(assign argl (op empty-arglist))', 'ev-operator-ready\n  (assign argl (op empty-arglist))');
fastOperator=fastOperator.replace('unknown-expression-type\nunknown-procedure-type','ev-variable-operator\n(assign val (op lookup-variable-value) (reg exp) (reg env))\n(goto (label ev-operator-ready))\nunknown-expression-type\nunknown-procedure-type');
s(32,installController(fastOperator), "(interpreted-value '(+ 20 22))",'42');
s(47,installController(controller)+`
((machine 'allocate-register) 'compapp)
(set-register-contents! machine 'compapp
 (assemble (append '((goto (label compound-apply))) '(${controller.replaceAll('`','')}) ) machine))
(define original-compile-proc-appl compile-proc-appl)
(define (compile-proc-appl target linkage)
 (let ((interpreted (make-label 'interpreted-call)) (back (make-label 'interpreted-return)))
  (append-instruction-sequences
   (make-instruction-sequence '(proc) '()
    (list '(test (op compound-procedure?) (reg proc)) (list 'branch (list 'label interpreted))))
   (original-compile-proc-appl target linkage)
   (make-instruction-sequence '(proc compapp continue) all-regs
    (append (list interpreted)
     (if (eq? linkage 'return) '() (list (list 'assign 'continue (list 'label back))))
     '((save continue) (goto (reg compapp)))
     (if (eq? linkage 'return) '()
      (append (list back) (if (eq? target 'val) '() (list (list 'assign target '(reg val))))
       (list (list 'goto (list 'label linkage))))))))))
`+runCompiled, `(begin (interpreted-value '(define (f x) (* x x))) (compiled-value '(define (g x) (+ (f x) 1))) (list (compiled-value '(g 6)) (interpreted-value '(g 7))))`,'(37 50)');
const compiledEvaluator=readFileSync(new URL('compiled-evaluator.scm',import.meta.url),'utf8');
const evaluatorCompiler=`
(for-each (lambda(binding) (define-variable! (car binding) (list 'primitive (cadr binding)) the-global-environment))
 (list (list 'assq assq) (list 'caar caar) (list 'cdar cdar) (list 'caadr caadr) (list 'cdadr cdadr) (list 'cddr cddr) (list 'cdddr cdddr) (list 'cadddr cadddr)
  (list 'string? string?) (list 'boolean? boolean?) (list 'set-car! set-car!) (list 'set-cdr! set-cdr!) (list 'error error) (list 'eof-object? eof-object?)
  (list 'underlying-apply (lambda(proc args)(apply-primitive-procedure proc args)))))
(define (expand-lets exp)
 (cond ((boolean? exp) (if exp 'true 'false)) ((not (pair? exp)) exp) ((eq? (car exp) 'quote) exp)
 ((eq? (car exp) 'let)
  (expand-lets (cons (cons 'lambda (cons (map car (cadr exp)) (cddr exp))) (map cadr (cadr exp)))))
 (else (map expand-lets exp))))
(define meta-program '(begin ${compiledEvaluator}))
`+runCompiled+`
(define (load-compiled-evaluator)
 (for-each (lambda(form)(compiled-value (expand-lets form))) (cdr meta-program)))
(define (compiled-meta-eval expression)
 (compiled-value (list 'meta-eval (list 'quote expression) 'meta-global)))`;
s(50,evaluatorCompiler,`(begin (load-compiled-evaluator)
 (compiled-meta-eval '(define (factorial n) (if (= n 0) 1 (* n (factorial (- n 1))))))
 (list (compiled-meta-eval '(factorial 5)) (compiled-meta-eval '((lambda(x) (set! x (+ x 1)) x) 6))))`,'(120 7)');
const cRuntime=readFileSync(new URL('c-runtime.c',import.meta.url),'utf8');
const cCompiler=readFileSync(new URL('c-compiler.scm',import.meta.url),'utf8');
s(52,`(define c-runtime ${JSON.stringify(cRuntime)})\n${cCompiler}\n(define meta-program '(begin ${compiledEvaluator}
 (meta-eval '(define (factorial n) (if (= n 0) 1 (* n (factorial (- n 1))))) meta-global)
 (list (meta-eval '(factorial 5) meta-global) (meta-eval '((lambda(x) (set! x (+ x 1)) x) 6) meta-global))))`,
`(let ((source (scheme->c meta-program))) (> (string-length source) 10000))`,'#t');
