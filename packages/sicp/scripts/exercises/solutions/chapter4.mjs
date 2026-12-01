import {readFileSync} from 'node:fs';
import {solution} from './registry.mjs';
import {bookSnippet} from '../../evaluator-programs.mjs';
const s=(n,code,q,e,options={})=>solution('4.'+n,code,q,e,{reference:n>=56?'query':n>=36?'amb':n>=26?'lazy':'strict',...options});
const install=(tag,body)=>`(define original-eval eval)
(define (eval exp env)
 (if (tagged-list? exp '${tag}) ${body} (original-eval exp env)))`;
const letCode=`(define (let->combination exp)
 (cons (cons 'lambda (cons (map car (cadr exp)) (cddr exp))) (map cadr (cadr exp))))`;
s(1,`(define (values-left exps env)
 (if (null? exps) '() (let ((first (eval (car exps) env))) (cons first (values-left (cdr exps) env)))))
(define (values-right exps env)
 (if (null? exps) '() (let ((rest (values-right (cdr exps) env))) (cons (eval (car exps) env) rest))))
(define (check-order collector)
 (let ((env (setup-environment)))
  (eval '(define counter 0) env)
  (collector '((begin (set! counter (+ counter 1)) counter) (begin (set! counter (+ counter 1)) counter)) env)))`, '(list (check-order values-left) (check-order values-right))','((1 2) (2 1))');
s(2,`(define (application? exp) (tagged-list? exp 'call))
(define (operator exp) (cadr exp))
(define (operands exp) (cddr exp))`, `(eval '(begin (define x 3) (call + x 4)) the-global-environment)`,'7');
s(3,`(define evaluation-methods '())
(define (install-evaluator! tag method) (set! evaluation-methods (cons (cons tag method) evaluation-methods)))
(define original-eval eval)
(define (eval exp env)
 (let ((method (and (pair? exp) (assq (car exp) evaluation-methods))))
  (if method ((cdr method) exp env) (original-eval exp env))))
(install-evaluator! 'quote (lambda(exp env)(text-of-quotation exp)))
(install-evaluator! 'set! eval-assignment)
(install-evaluator! 'define eval-definition)
(install-evaluator! 'if eval-if)
(install-evaluator! 'lambda (lambda(exp env)(make-procedure (lambda-parameters exp) (lambda-body exp) env)))
(install-evaluator! 'begin (lambda(exp env)(eval-sequence (begin-actions exp) env)))
(install-evaluator! 'cond (lambda(exp env)(eval (cond->if exp) env)))`, `(eval '(begin (define (square x) (* x x)) (square 7)) the-global-environment)`,'49');
s(4,`(define original-eval eval)
(define (eval exp env)
 (cond ((tagged-list? exp 'and)
   (let loop ((xs (cdr exp)) (last #t))
    (if (null? xs) last (let ((v (eval (car xs) env))) (if (false? v) #f (loop (cdr xs) v))))))
 ((tagged-list? exp 'or)
   (let loop ((xs (cdr exp)))
    (if (null? xs) #f (let ((v (eval (car xs) env))) (if (true? v) v (loop (cdr xs)))))))
 (else (original-eval exp env))))`, `(eval '(list (and) (or) (and 1 2) (or false 7 (/ 1 0))) the-global-environment)`,'(#t #f 2 7)');
s(5,`(define original-expand-clauses expand-clauses)
(define (expand-clauses clauses)
 (if (null? clauses) 'false
  (let ((clause (car clauses)) (rest (cdr clauses)))
   (if (and (pair? (cdr clause)) (eq? (cadr clause) '=>))
    (let ((tmp (gensym)))
     (list (list 'lambda (list tmp) (make-if tmp (list (caddr clause) tmp) (expand-clauses rest))) (car clause)))
    (original-expand-clauses clauses)))))`, `(eval '(cond ((+ 2 3) => (lambda(x)(* x x))) (else 0)) the-global-environment)`,'25');
s(6,letCode+'\n'+install('let','(eval (let->combination exp) env)'), `(eval '(let ((x 3) (y 4)) (+ x y)) the-global-environment)`,'7');
s(7,letCode+`
(define (let*->nested-lets exp)
 (let loop ((bindings (cadr exp)))
  (if (null? bindings) (cons 'let (cons '() (cddr exp)))
   (list 'let (list (car bindings)) (loop (cdr bindings))))))
(define original-eval eval)
(define (eval exp env)
 (cond ((tagged-list? exp 'let*) (eval (let*->nested-lets exp) env))
 ((tagged-list? exp 'let) (eval (let->combination exp) env)) (else (original-eval exp env))))`, `(eval '(let* ((x 3) (y (+ x 2))) (* x y)) the-global-environment)`,'15');
s(8,letCode+`
(define ordinary-let->combination let->combination)
(define (let->combination exp)
 (if (symbol? (cadr exp))
  (let* ((name (cadr exp)) (bindings (caddr exp)) (temps (map (lambda(b)(gensym)) bindings)))
   (cons (cons 'lambda (cons temps
    (list (list 'define (cons name (map car bindings)) (cons 'begin (cdddr exp))) (cons name temps)))) (map cadr bindings)))
  (ordinary-let->combination exp)))
`+install('let','(eval (let->combination exp) env)'), `(eval '(let loop ((n 5) (p 1)) (if (= n 0) p (loop (- n 1) (* n p)))) the-global-environment)`,'120');
s(9,`(define (while->combination exp)
 (let ((loop-name (gensym)))
  (list (list 'lambda '()
    (list 'define (list loop-name) (list 'if (cadr exp) (cons 'begin (append (cddr exp) (list (list loop-name)))) 'false))
    (list loop-name)))))
`+install('while','(eval (while->combination exp) env)'), `(eval '(begin (define n 0) (while (< n 5) (set! n (+ n 1))) n) the-global-environment)`,'5');
s(10,`(define (lambda? exp) (tagged-list? exp 'function))
(define (make-lambda parameters body) (cons 'function (cons parameters body)))
(define (application? exp) (tagged-list? exp 'call))
(define (operator exp) (cadr exp))
(define (operands exp) (cddr exp))`, `(eval '(call (function (x) (call * x x)) 7) the-global-environment)`,'49');
const frames=`(define (make-frame variables values) (cons 'frame (map cons variables values)))
(define (frame-variables frame) (map car (cdr frame)))
(define (frame-values frame) (map cdr (cdr frame)))
(define (add-binding-to-frame! var val frame) (set-cdr! frame (cons (cons var val) (cdr frame))))
(define (find-binding var env)
 (if (null? env) #f (or (assq var (cdr (car env))) (find-binding var (cdr env)))))
(define (lookup-variable-value var env)
 (let ((binding (find-binding var env))) (if binding (cdr binding) (error "Unbound variable" var))))
(define (set-variable-value! var val env)
 (let ((binding (find-binding var env))) (if binding (set-cdr! binding val) (error "Unbound variable" var))))
(define (define-variable! var val env)
 (let* ((frame (car env)) (binding (assq var (cdr frame))))
  (if binding (set-cdr! binding val) (add-binding-to-frame! var val frame))))
(define the-global-environment (setup-environment))`;
s(11,frames, `(eval '(begin (define x 5) (set! x 9) ((lambda(y)(+ x y)) 3)) the-global-environment)`,'12');
s(12,frames+`
(define (scan-environment var env found missing)
 (let ((binding (find-binding var env))) (if binding (found binding) (missing))))
(define (lookup-variable-value var env)
 (scan-environment var env cdr (lambda()(error "Unbound variable" var))))
(define (set-variable-value! var val env)
 (scan-environment var env (lambda(binding)(set-cdr! binding val)) (lambda()(error "Unbound variable" var))))`, `(eval '(begin (define x false) (set! x 10) x) the-global-environment)`,'10');
s(13,frames+`
(define (make-unbound! var env)
 (let loop ((previous (car env)))
  (let ((rest (cdr previous)))
   (cond ((null? rest) (error "No local binding" var))
    ((eq? (caar rest) var) (set-cdr! previous (cdr rest)))
    (else (loop rest))))))
`+install('make-unbound!','(begin (make-unbound! (cadr exp) env) \'ok)'), `(eval '(begin (define x 7) ((lambda(x)(make-unbound! x) x) 3)) the-global-environment)`,'7');
const scan=`(define unassigned '*unassigned*)
(define old-lookup lookup-variable-value)
(define (lookup-variable-value var env)
 (let ((v (old-lookup var env))) (if (eq? v unassigned) (error "Unassigned variable" var) v)))
(define (scan-out-defines body)
 (let ((defs (filter definition? body)) (others (filter (lambda(e)(not (definition? e))) body)))
  (if (null? defs) body
   (list (cons (cons 'lambda (cons (map definition-variable defs)
     (append (map (lambda(d)(list 'set! (definition-variable d) (definition-value d))) defs) others)))
     (map (lambda(d)(list 'quote unassigned)) defs))))))
(define original-make-procedure make-procedure)
(define (make-procedure params body env) (original-make-procedure params (scan-out-defines body) env))`;
s(17,scan, `(eval '((lambda(n) (define (even n) (if (= n 0) true (odd (- n 1)))) (define (odd n) (if (= n 0) false (even (- n 1)))) (even n)) 10) the-global-environment)`,'#t');
s(21,letCode+`
(define (letrec->let exp)
 (let ((bindings (cadr exp)))
  (cons 'let (cons (map (lambda(b)(list (car b) (list 'quote '*unassigned*))) bindings)
   (append (map (lambda(b)(list 'set! (car b) (cadr b))) bindings) (cddr exp))))))
(define old-lookup lookup-variable-value)
(define (lookup-variable-value var env)
 (let ((v (old-lookup var env))) (if (eq? v '*unassigned*) (error "Unassigned variable" var) v)))
(define original-eval eval)
(define (eval exp env)
 (cond ((tagged-list? exp 'letrec) (eval (letrec->let exp) env))
 ((tagged-list? exp 'let) (eval (let->combination exp) env)) (else (original-eval exp env))))`, `(eval '(letrec ((fact (lambda(n)(if (= n 0) 1 (* n (fact (- n 1))))))) (fact 5)) the-global-environment)`,'120');
s(22,`(define (factorial-without-define n)
 ((lambda(f)(f f n)) (lambda(self n)(if (= n 0) 1 (* n (self self (- n 1)))))))
(define (even-without-define n)
 ((lambda(e o)(e e o n))
  (lambda(e o n)(if (= n 0) #t (o e o (- n 1))))
  (lambda(e o n)(if (= n 0) #f (e e o (- n 1))))))`, '(list (factorial-without-define 6) (even-without-define 12) (even-without-define 7))','(720 #t #f)');
const analyzer=['analyze','analyze_literal','analyze_quoted','analyze_variable','analyze_assignment','analyze_if','analyze_lambda','analyze_sequence','analyze_application'].map(bookSnippet).join('\n')+`
(define (analyze-definition exp)
 (let ((var (definition-variable exp)) (vproc (analyze (definition-value exp))))
  (lambda(env)(define-variable! var (vproc env) env) 'ok)))
(define (execute-application proc args)
 (cond ((primitive-procedure? proc) (apply-primitive-procedure proc args))
 ((compound-procedure? proc) ((procedure-body proc) (extend-environment (procedure-parameters proc) args (procedure-environment proc))))
 (else (error "Not a procedure" proc))))`;
s(23,analyzer+'\n'+letCode+`
(define original-analyze analyze)
(define (analyze exp) (if (tagged-list? exp 'let) (analyze (let->combination exp)) (original-analyze exp)))`, `((analyze '(let ((x 6)) (* x x))) the-global-environment)`,'36');
s(25,analyzer+`
(define (benchmark expression repetitions)
 (let* ((start (Date.now)) (compiled (analyze expression)) (analysis-ms (- (Date.now) start)) (execution-start (Date.now)))
  (let loop ((n repetitions)) (if (> n 0) (begin (compiled the-global-environment) (loop (- n 1)))))
  (list analysis-ms (- (Date.now) execution-start))))`, `(let ((times (benchmark '(* (+ 1 2) (+ 3 4)) 100))) (and (= (length times) 2) (>= (car times) 0) (>= (cadr times) 0)))`,'#t');
s(27,install('unless',"(eval (list 'if (cadr exp) (cadddr exp) (caddr exp)) env)"), `(actual-value '(unless false 42 (/ 1 0)) the-global-environment)`,'42');
s(29,`(define expression '((lambda(f)(f 7)) ((lambda(x)x) (lambda(n)(* n n)))))`, '(actual-value expression the-global-environment)','49');
s(30,`(define (memoization-example)
 (actual-value '(begin (define count 0) (define (id x) (set! count (+ count 1)) x) (define (square x) (* x x)) (square (id 10))) the-global-environment)
 (actual-value 'count the-global-environment))`, '(memoization-example)','1');
s(32,`(define original-apply apply)
(define original-force-it force-it)
(define (force-it obj)
 (if (and (pair? obj) (eq? (car obj) 'plain-thunk))
  (actual-value (cadr obj) (caddr obj)) (original-force-it obj)))
(define (prepare-argument formal operand env)
 (cond ((symbol? formal) (actual-value operand env))
 ((eq? (cadr formal) 'lazy) (list 'plain-thunk operand env))
 ((eq? (cadr formal) 'lazy-memo) (delay-it operand env))
 (else (error "Unknown parameter mode" formal))))
(define (apply procedure arguments env)
 (if (compound-procedure? procedure)
  (let ((formals (procedure-parameters procedure)))
   (eval-sequence (procedure-body procedure)
    (extend-environment (map (lambda(f)(if (pair? f) (car f) f)) formals)
      (map (lambda(f a)(prepare-argument f a env)) formals arguments)
      (procedure-environment procedure))))
  (original-apply procedure arguments env)))`, `(actual-value '((lambda(x (y lazy) (z lazy-memo)) (+ x z z)) 1 (/ 1 0) 3) the-global-environment)`,'7');
const lazyPairs=`(define (lazy-cons head tail) (vector head tail))
(define (lazy-car pair) (force (vector-ref pair 0)))
(define (lazy-cdr pair) (force (vector-ref pair 1)))
(define-syntax lazy-pair (syntax-rules () ((_ head tail) (lazy-cons (delay head) (delay tail)))))`;
s(33,lazyPairs+`\n(define example (lazy-pair (/ 1 0) (lazy-pair 7 '())))`, '(lazy-car (lazy-cdr example))','7');
s(34,lazyPairs+`
(define (lazy-quote datum)
 (if (pair? datum) (lazy-pair (lazy-quote (car datum)) (lazy-quote (cdr datum))) datum))`, `(lazy-car (lazy-cdr (lazy-quote '(a b c))))`,'b');
s(35,lazyPairs+`
(define (lazy-preview xs limit)
 (cond ((null? xs) '()) ((= limit 0) '(…))
 (else (cons (lazy-car xs) (lazy-preview (lazy-cdr xs) (- limit 1))))))
(define (integers-from n) (lazy-pair n (integers-from (+ n 1))))`, '(lazy-preview (integers-from 1) 4)','(1 2 3 4 …)');
const ambSupport=`(define original-analyze analyze)
(define (analyze exp)
 (cond ((tagged-list? exp 'amb) (analyze-amb exp))
 ((tagged-list? exp 'let)
  (analyze (cons (make-lambda (map car (cadr exp)) (cddr exp)) (map cadr (cadr exp)))))
  (else (original-analyze exp))))
(define (amb-load expression)
 (ambeval expression the-global-environment (lambda(v next) v) (lambda()(error "Definition failed"))))
(define (amb-values expression limit)
 (let ((answer '()) (remaining limit))
  (ambeval expression the-global-environment
   (lambda(v next) (set! answer (cons v answer)) (set! remaining (- remaining 1)) (if (> remaining 0) (next) 'done))
   (lambda() 'done))
  (reverse answer)))
(amb-load '(define (require p) (if (not p) (amb) false)))
(amb-load '(define (an-element-of xs) (require (not (null? xs))) (amb (car xs) (an-element-of (cdr xs)))))
(amb-load '(define (an-integer-between lo hi) (require (<= lo hi)) (amb lo (an-integer-between (+ lo 1) hi))))`;
s(36,ambSupport+`
(amb-load '(define (triple lo hi)
 (let ((i (an-integer-between lo hi))) (let ((j (an-integer-between i hi))) (let ((k (an-integer-between j hi)))
 (require (= (+ (* i i) (* j j)) (* k k))) (list i j k))))))`, `(amb-values '(triple 1 5) 10)`,'((3 4 5))');
s(37,ambSupport+`
(amb-load '(define (integer-from n) (amb n (integer-from (+ n 1)))))
(amb-load '(define (triples)
 (let ((k (integer-from 1))) (let ((i (an-integer-between 1 k))) (let ((j (an-integer-between i k)))
 (require (= (+ (* i i) (* j j)) (* k k))) (list i j k))))))`, `(amb-values '(triples) 1)`,'((3 4 5))');
const perm=`(define (permutations xs)
 (if (null? xs) (list '())
  (apply-in-underlying-scheme append (map (lambda(x) (map (lambda(rest)(cons x rest)) (permutations (filter (lambda(y)(not (equal? x y))) xs)))) xs))))
(define (office-valid? assignment omit-adjacency?)
 (let ((alyssa (list-ref assignment 0)) (ben (list-ref assignment 1)) (cy (list-ref assignment 2)) (lem (list-ref assignment 3)) (louis (list-ref assignment 4)))
  (and (not (= alyssa 5)) (not (= ben 1)) (not (= cy 1)) (not (= cy 5)) (> lem ben)
   (or omit-adjacency? (not (= (abs (- louis cy)) 1))) (not (= (abs (- cy ben)) 1)))))
(define (office-solutions omit?) (filter (lambda(p)(office-valid? p omit?)) (permutations '(1 2 3 4 5))))`;
s(39,ambSupport+perm+`
(define assignments (office-solutions #t))
(amb-load (list 'define 'assignments (list 'quote assignments)))`, `(length (amb-values '(an-element-of assignments) 100))`,'5');
for(const n of [40,41])s(n,perm+`
(define (office-pruned)
 (let ((visited 0))
  (define (search remaining chosen)
   (if (null? remaining) (if (office-valid? (reverse chosen) #f) (list (reverse chosen)) '())
    (apply-in-underlying-scheme append
     (map (lambda(x)
       (set! visited (+ visited 1))
       (let ((k (length chosen)))
        (if (cond ((= k 0) (not (= x 5))) ((= k 1) (not (= x 1)))
          ((= k 2) (and (not (= x 1)) (not (= x 5)) (not (= (abs (- x (car chosen))) 1))))
          ((= k 3) (> x (cadr chosen))) ((= k 4) (not (= (abs (- x (cadr chosen))) 1))) (else #t))
         (search (filter (lambda(y)(not (= x y))) remaining) (cons x chosen)) '()))) remaining))))
  (let ((answer (search '(1 2 3 4 5) '()))) (list answer visited))))`, '(let ((r (office-pruned))) (list (car r) (< (cadr r) 325)))','(((3 2 4 5 1)) #t)');
s(42,perm, '(office-solutions #f)','((3 2 4 5 1))');
s(43,perm+`
(define (xor p q) (not (eq? (not p) (not q))))
(define (lunch-order)
 (filter (lambda(p)
  (let ((a (list-ref p 0)) (c (list-ref p 1)) (e (list-ref p 2)) (l (list-ref p 3)) (o (list-ref p 4)))
   (and (xor (= l 2) (= a 3)) (xor (= c 1) (= e 2)) (xor (= e 3) (= c 5))
        (xor (= l 2) (= o 4)) (xor (= o 4) (= a 1))))) (permutations '(1 2 3 4 5))))`, '(lunch-order)','((3 5 2 1 4))');
s(44,ambSupport+perm+`
; People: Alyssa Ben Cy Eva Louis. Values are the chapters they check.
(define solved '(data machines state meta functions))
(define (checking-solutions alyssa-meta?)
 (filter (lambda(checks)
   (and (eq? (list-ref checks 4) 'machines)
        (or (not alyssa-meta?) (eq? (car checks) 'meta))
        (not (member #t (map eq? checks solved)))
        (let loop ((c checks) (s solved))
         (if (eq? (car c) 'functions) (eq? (car s) (list-ref checks 3)) (loop (cdr c) (cdr s))))))
  (permutations solved)))
(amb-load (list 'define 'choices (list 'quote (checking-solutions #t))))`, `(list (amb-values '(an-element-of choices) 10) (length (checking-solutions #f)))`, '(((meta data functions state machines)) 2)');
s(45,ambSupport+`
(amb-load '(define (safe? row rows distance)
 (if (null? rows) true (if (= row (car rows)) false (if (= (abs (- row (car rows))) distance) false (safe? row (cdr rows) (+ distance 1)))))))
(amb-load '(define (queens n)
 (define (place rows k)
  (if (= k n) rows (let ((row (an-integer-between 1 n))) (require (safe? row rows 1)) (place (cons row rows) (+ k 1)))))
 (place '() 0)))`, `(amb-values '(queens 4) 10)`,'((3 1 4 2) (2 4 1 3))');
const parser=ambSupport+`
(amb-load '(define unparsed '()))
(amb-load '(define (parse-word vocabulary)
 (require (not (null? unparsed))) (require (memq (car unparsed) (cdr vocabulary)))
 (let ((word (car unparsed))) (set! unparsed (cdr unparsed)) (list (car vocabulary) word))))
(amb-load '(define articles '(article the a)))
(amb-load '(define nouns '(noun student professor cat)))
(amb-load '(define verbs '(verb studies sleeps lectures)))
(amb-load '(define adjectives '(adjective clever tired)))
(amb-load '(define adverbs '(adverb quietly carefully)))
(amb-load '(define (noun-phrase)
 (let ((article (parse-word articles)))
  (amb (list 'noun-phrase article (parse-word nouns))
       (list 'noun-phrase article (parse-word adjectives) (parse-word nouns))))))
(amb-load '(define (verb-phrase)
 (let ((verb (parse-word verbs))) (amb (list 'verb-phrase verb) (list 'verb-phrase verb (parse-word adverbs))))))
(amb-load '(define (sentence) (let ((noun (noun-phrase))) (list 'sentence noun (verb-phrase)))))
(amb-load '(define (parse words) (set! unparsed words) (let ((tree (sentence))) (require (null? unparsed)) tree)))`;
s(49,parser, `(length (amb-values '(parse '(the clever student studies quietly)) 10))`,'1');
s(50,parser+`
(amb-load '(define (parse-word vocabulary) (list (car vocabulary) (an-element-of (cdr vocabulary)))))`, `(length (amb-values '(sentence) 6))`,'6');
s(51,ambSupport+`
(define (shuffle xs)
 (if (null? xs) '()
  (let* ((i (inexact->exact (floor (* (Math.random) (length xs))))) (x (list-ref xs i)))
   (cons x (shuffle (let loop ((ys xs) (k i)) (if (= k 0) (cdr ys) (cons (car ys) (loop (cdr ys) (- k 1))))))))))
(define before-ramb analyze)
(define (analyze exp)
 (if (tagged-list? exp 'ramb)
  (let ((choices (map analyze (cdr exp))))
   (lambda(env succeed fail)
    (let try ((rest (shuffle choices)))
     (if (null? rest) (fail) ((car rest) env succeed (lambda()(try (cdr rest))))))))
  (before-ramb exp)))`, `(let ((values (amb-values '(ramb 1 2 3) 10))) (and (= (length values) 3) (equal? (sort values <) '(1 2 3))))`,'#t');
s(52,ambSupport+`
(define before-permanent analyze)
(define (analyze exp)
 (if (tagged-list? exp 'permanent-set!)
  (let ((var (cadr exp)) (value (analyze (caddr exp))))
   (lambda(env succeed fail) (value env (lambda(v next)(set-variable-value! var v env) (succeed 'ok next)) fail)))
  (before-permanent exp)))
(amb-load '(define count 0))`, `(list (amb-values '(let ((x (amb 1 2 3))) (permanent-set! count (+ count 1)) (require (= x 3)) count) 10) (lookup-variable-value 'count the-global-environment))`,'((3) 3)');
s(53,ambSupport+`
(define before-if-fail analyze)
(define (analyze exp)
 (if (tagged-list? exp 'if-fail)
  (let ((first (analyze (cadr exp))) (second (analyze (caddr exp))))
   (lambda(env succeed fail)(first env succeed (lambda()(second env succeed fail)))))
  (before-if-fail exp)))`, `(amb-values '(if-fail (amb 1 2) 'done) 10)`,'(1 2 done)');
s(55,ambSupport+`
(define before-require analyze)
(define (analyze exp)
 (if (tagged-list? exp 'require)
  (let ((predicate (analyze (cadr exp))))
   (lambda(env succeed fail)
    (predicate env (lambda(value next)(if (true? value) (succeed 'ok next) (next))) fail)))
  (before-require exp)))`, `(amb-values '(let ((x (amb 1 2 3))) (require (> x 1)) x) 10)`,'(2 3)');
const querySupport=`(define (execute exp) (apply (eval (predicate exp)) (args exp)))
(define (assert! statement) (add-rule-or-assertion! (query-syntax-process statement)))
(define (answers query)
 (let ((q (query-syntax-process query)))
  (let loop ((stream (qeval q (singleton-stream '()))))
   (if (stream-null? stream) '()
    (cons (instantiate q (stream-car stream) (lambda(v f)(contract-question-mark v))) (loop (stream-cdr stream)))))))
(assert! '(rule (same ?x ?x)))
${Array.from({length:9},(_,i)=>bookSnippet('sample_data_base_'+(i+1))).map(code=>`(for-each assert! '(\n${code}\n))`).join('\n')}
(assert! '${bookSnippet('rules_1')})`;
s(56,querySupport+`
(define queries '((supervisor ?person (Bitdiddle Ben)) (job ?person (accounting . ?role)) (address ?person (Slumerville . ?rest))))`, '(map (lambda(q)(length (answers q))) queries)','(3 2 3)');
s(57,querySupport+`
(define queries
 '((and (supervisor ?person (Bitdiddle Ben)) (address ?person ?address))
   (and (salary (Bitdiddle Ben) ?ben) (salary ?person ?salary) (lisp-value < ?salary ?ben))
   (and (supervisor ?person ?boss) (job ?boss ?job) (not (job ?boss (computer . ?rest))))))`, '(map (lambda(q)(length (answers q))) queries)','(3 6 4)');
s(58,querySupport+`
(assert! '(rule (can-replace ?a ?b)
 (and (job ?a ?job-a) (job ?b ?job-b) (or (same ?job-a ?job-b) (can-do-job ?job-a ?job-b)) (not (same ?a ?b)))))
(define replacement-query '(can-replace ?who (Fect Cy D)))
(define cheaper-query '(and (salary ?a ?sa) (salary ?b ?sb) (lisp-value < ?sa ?sb) (can-replace ?a ?b)))`, `(list (length (answers replacement-query))
 (length (answers '(and (can-replace (Fect Cy D) (Hacker Alyssa P)) (salary (Fect Cy D) ?a) (salary (Hacker Alyssa P) ?b) (lisp-value < ?a ?b))))
 (length (answers '(and (can-replace (Aull DeWitt) (Warbucks Oliver)) (salary (Aull DeWitt) ?a) (salary (Warbucks Oliver) ?b) (lisp-value < ?a ?b)))))`,'(2 1 1)' );
s(59,querySupport+`
(assert! '(rule (big-shot ?person ?division)
 (and (job ?person (?division . ?role))
      (not (and (supervisor ?person ?boss) (job ?boss (?division . ?other-role)))))))`, `(length (answers '(big-shot ?person ?division)))`,'3');
s(60,querySupport+`
(for-each assert! '((meeting accounting (Monday 9am)) (meeting administration (Monday 10am)) (meeting computer (Wednesday 3pm)) (meeting administration (Friday 1pm)) (meeting whole-company (Wednesday 4pm))))
(assert! '(rule (meeting-time ?person ?when)
 (or (and (job ?person (?division . ?role)) (meeting ?division ?when)) (meeting whole-company ?when))))`, `(list (length (answers '(meeting ?division (Wednesday ?time)))) (length (answers '(meeting-time (Hacker Alyssa P) ?when))))`,'(2 2)');
s(61,querySupport+`
(define (name-before? a b) (string<? (format "~s" a) (format "~s" b)))
(assert! '(rule (neighbors-once ?a ?b) (and (lives-near ?a ?b) (lisp-value name-before? ?a ?b))))`, `(length (answers '(neighbors-once ?a ?b)))`,'4');
s(63,querySupport+`
(assert! '(rule (last-pair (?x) (?x))))
(assert! '(rule (last-pair (?head . ?tail) ?last) (last-pair ?tail ?last)))`, `(answers '(last-pair (1 2 3) ?last))`,'((last-pair (1 2 3) (3)))');
const genealogy=`(for-each assert! '((son Adam Cain) (son Cain Enoch) (son Enoch Irad) (son Irad Mehujael) (son Mehujael Methushael) (son Methushael Lamech) (wife Lamech Ada) (son Ada Jabal) (son Ada Jubal)))
(assert! '(rule (child ?parent ?child) (or (son ?parent ?child) (and (wife ?parent ?wife) (son ?wife ?child)))))
(assert! '(rule (grandson ?grandparent ?child) (and (child ?grandparent ?parent) (child ?parent ?child))))`;
s(64,querySupport+genealogy, `(answers '(grandson Cain ?who))`,'((grandson Cain Irad))');
s(67,querySupport+`
(define (unique-by key values)
 (let loop ((xs values) (seen '()) (out '()))
  (if (null? xs) (reverse out)
   (let ((k (key (car xs)))) (if (member k seen) (loop (cdr xs) seen out) (loop (cdr xs) (cons k seen) (cons (car xs) out)))))))
(define (salary-total query)
 (let ((rows (unique-by cadr (answers query))))
  (apply + (map caddr rows))))`, `(salary-total '(salary ?person ?amount))`,'458000');
s(68,querySupport+`
(define query-history '())
(define (canonical-query query frame)
 (let ((names '()))
  (define (walk value)
   (cond ((var? value)
    (let ((entry (assoc value names)))
     (if entry (cdr entry)
      (let ((name (list '? (length names)))) (set! names (cons (cons value name) names)) name))))
    ((pair? value) (cons (walk (car value)) (walk (cdr value)))) (else value)))
  (walk (instantiate query frame (lambda(v f)v)))))
(define (under-history history thunk)
 (let ((old query-history))
  (dynamic-wind (lambda()(set! query-history history)) thunk (lambda()(set! query-history old)))))
(define (guard-stream stream history)
 (if (stream-null? stream) stream
  (cons-stream (stream-car stream) (under-history history (lambda()(guard-stream (stream-cdr stream) history))))))
(define original-apply-a-rule apply-a-rule)
(define (apply-a-rule rule pattern frame)
 (let ((key (list (canonical-query pattern frame) (conclusion rule))))
  (if (member key query-history) the-empty-stream
   (let ((history (cons key query-history)))
    (under-history history (lambda()(guard-stream (original-apply-a-rule rule pattern frame) history)))))))
(assert! '(rule (loop ?x) (loop ?x)))`, `(answers '(loop a))`,'()');
s(69,querySupport+`
(for-each assert! '(${bookSnippet('append_to_form')}))
(assert! '(rule (reverse-list () ())))
(assert! '(rule (reverse-list (?head . ?tail) ?answer)
 (and (reverse-list ?tail ?rest) (append-to-form ?rest (?head) ?answer))))`, `(answers '(reverse-list (a b c) ?answer))`,'((reverse-list (a b c) (c b a)))');
s(70,querySupport+genealogy+`
(assert! '(rule ((grandson) ?a ?b) (grandson ?a ?b)))
(assert! '(rule ((great . ?relation) ?a ?b) (and (child ?a ?middle) (?relation ?middle ?b))))`, `(answers '((great grandson) Adam ?who))`,'(((great grandson) Adam Irad))');
s(75,querySupport+`
(define (simple-flatten streams)
 (cond ((stream-null? streams) the-empty-stream)
 ((stream-null? (stream-car streams)) (simple-flatten (stream-cdr streams)))
 (else (cons-stream (stream-car (stream-car streams)) (simple-flatten (stream-cdr streams))))))
(define (simple-stream-flatmap procedure stream) (simple-flatten (stream-map procedure stream)))
(define (negate operands frames)
 (simple-stream-flatmap (lambda(frame)
  (if (stream-null? (qeval (negated-query operands) (singleton-stream frame))) (singleton-stream frame) the-empty-stream)) frames))
(define (lisp-value call frames)
 (simple-stream-flatmap (lambda(frame)
  (if (execute (instantiate call frame (lambda(v f)(error "Unbound predicate argument" v)))) (singleton-stream frame) the-empty-stream)) frames))
(put 'not 'qeval negate)
(put 'lisp-value 'qeval lisp-value)`, `(length (answers '(and (salary ?person ?salary) (lisp-value > ?salary 100000))))`,'1');
s(76,querySupport+`
(define (uniquely-asserted operands frames)
 (stream-flatmap (lambda(frame)
  (let ((results (qeval (car operands) (singleton-stream frame))))
   (if (or (stream-null? results) (not (stream-null? (stream-cdr results)))) the-empty-stream results))) frames))
(put 'unique 'qeval uniquely-asserted)`, `(list (length (answers '(unique (job ?who (computer wizard))))) (length (answers '(unique (job ?who (computer programmer))))))`,'(1 0)');
s(77,querySupport+`
(define (merge-frames a b)
 (cond ((eq? b 'failed) 'failed) ((null? a) b)
 (else (merge-frames (cdr a) (unify-match (binding-variable (car a)) (binding-value (car a)) b)))))
(define (join-streams left right)
 (stream-flatmap (lambda(a)
  (stream-flatmap (lambda(b)(let ((merged (merge-frames a b))) (if (eq? merged 'failed) the-empty-stream (singleton-stream merged)))) right)) left))
(define (parallel-conjoin conjuncts input)
 (if (null? conjuncts) input
  (join-streams (qeval (car conjuncts) input) (parallel-conjoin (cdr conjuncts) input))))
(put 'and 'qeval parallel-conjoin)`, `(length (answers '(and (supervisor ?person (Bitdiddle Ben)) (address ?person ?address))))`,'3');
s(78,querySupport+`
(define (ground? value frame)
 (cond ((var? value) (let ((binding (binding-in-frame value frame))) (and binding (ground? (binding-value binding) frame))))
       ((pair? value) (and (ground? (car value) frame) (ground? (cdr value) frame))) (else #t)))
(define (filter-query? q) (and (pair? q) (memq (car q) '(not lisp-value))))
(define (ready-query? q frame) (or (not (filter-query? q)) (ground? q frame)))
(define (schedule-conjuncts goals frame)
 (if (null? goals) (singleton-stream frame)
  (let choose ((before '()) (after goals))
   (cond ((null? after) (error "Unbound variables in delayed filters" goals))
    ((ready-query? (car after) frame)
     (stream-flatmap (lambda(next) (schedule-conjuncts (append (reverse before) (cdr after)) next))
      (qeval (car after) (singleton-stream frame))))
    (else (choose (cons (car after) before) (cdr after)))))))
(define (delayed-conjoin goals frames)
 (stream-flatmap (lambda(frame)(schedule-conjuncts goals frame)) frames))
(put 'and 'qeval delayed-conjoin)`, `(length (answers '(and (lisp-value > ?salary 100000) (salary ?person ?salary))))`,'1');
const ambReference=readFileSync(new URL('../../../public/docs/exercises/reference-amb.scm',import.meta.url),'utf8');
s(79,querySupport+`
(define (stream-list s) (if (stream-null? s) '() (cons (stream-car s) (stream-list (stream-cdr s)))))
(define query-facts (stream-list THE-ASSERTIONS))
(define query-rules (stream-list THE-RULES))
(define query-host-eval eval)
(define query-host-apply apply)
(define (host-execute call) (query-host-apply (query-host-eval (car call)) (cdr call)))
`+ambReference+'\n'+ambSupport+`
(for-each (lambda(binding) (define-variable! (car binding) (list 'primitive (cadr binding)) the-global-environment))
 (list (list 'unify-match unify-match) (list 'rename-variables-in rename-variables-in)
  (list 'conclusion conclusion) (list 'rule-body rule-body) (list 'instantiate instantiate)
  (list 'host-execute host-execute)
  (list 'ground-query (lambda(q frame)(instantiate q frame (lambda(v f)(error "Unbound predicate argument" v)))))
  (list 'no-proof? (lambda(q frame)(null? (amb-values (list 'prove (list 'quote q) (list 'quote frame)) 1))))))
(amb-load (list 'define 'facts (list 'quote query-facts)))
(amb-load (list 'define 'rules (list 'quote query-rules)))
(amb-load '(define (prove-all goals frame)
 (if (null? goals) frame (prove-all (cdr goals) (prove (car goals) frame)))))
(amb-load '(define (prove query frame)
 (cond ((eq? (car query) 'always-true) frame)
  ((eq? (car query) 'and) (prove-all (cdr query) frame))
  ((eq? (car query) 'or) (prove (an-element-of (cdr query)) frame))
  ((eq? (car query) 'not) (require (no-proof? (cadr query) frame)) frame)
  ((eq? (car query) 'lisp-value) (require (host-execute (ground-query (cdr query) frame))) frame)
  (else
   (amb
    (let ((next (unify-match query (an-element-of facts) frame))) (require (not (eq? next 'failed))) next)
    (let ((rule (rename-variables-in (an-element-of rules))))
     (let ((next (unify-match query (conclusion rule) frame)))
      (require (not (eq? next 'failed))) (prove (rule-body rule) next))))))))
(define (amb-query query)
 (let ((pattern (query-syntax-process query)))
  (map (lambda(frame)(instantiate pattern frame (lambda(v f)(contract-question-mark v))))
   (amb-values (list 'prove (list 'quote pattern) (list 'quote '())) 100))))`, `(length (amb-query '(supervisor ?person (Bitdiddle Ben))))`,'3');
s(80,`
; Each invocation owns a frame of variable cells; rule text is never renamed.
(define (make-scope)
 (let ((cells '()))
  (lambda(name)
   (let ((cell (assq name cells)))
    (if cell (cdr cell)
     (let ((value (vector name))) (set! cells (cons (cons name value) cells)) value))))))
(define (variable-name? x)
 (and (symbol? x) (> (string-length (symbol->string x)) 0) (char=? (string-ref (symbol->string x) 0) #\\?)))
(define (scoped expression scope)
 (cond ((variable-name? expression) (scope expression))
  ((pair? expression) (cons (scoped (car expression) scope) (scoped (cdr expression) scope))) (else expression)))
(define (deref term bindings)
 (if (vector? term) (let ((entry (assq term bindings))) (if entry (deref (cdr entry) bindings) term)) term))
(define (occurs? cell term bindings)
 (let ((value (deref term bindings)))
  (cond ((eq? cell value) #t) ((pair? value) (or (occurs? cell (car value) bindings) (occurs? cell (cdr value) bindings))) (else #f))))
(define (scope-unify left right bindings)
 (if (eq? bindings 'failed) bindings
  (let ((a (deref left bindings)) (b (deref right bindings)))
   (cond ((eq? a b) bindings)
    ((vector? a) (if (occurs? a b bindings) 'failed (cons (cons a b) bindings)))
    ((vector? b) (scope-unify b a bindings))
    ((and (pair? a) (pair? b)) (scope-unify (cdr a) (cdr b) (scope-unify (car a) (car b) bindings)))
    ((equal? a b) bindings) (else 'failed)))))
(define (scope-value term bindings)
 (let ((value (deref term bindings)))
  (cond ((vector? value) (vector-ref value 0))
   ((pair? value) (cons (scope-value (car value) bindings) (scope-value (cdr value) bindings))) (else value))))
(define (flatmap procedure values) (if (null? values) '() (append (procedure (car values)) (flatmap procedure (cdr values)))))
(define (prove-scoped goal bindings context)
 (let ((goal (deref goal bindings)))
  (cond ((eq? (car goal) 'and)
    (let loop ((goals (cdr goal)) (states (list bindings)))
     (if (null? goals) states (loop (cdr goals) (flatmap (lambda(state)(prove-scoped (car goals) state context)) states)))))
   ((eq? (car goal) 'or) (flatmap (lambda(branch)(prove-scoped branch bindings context)) (cdr goal)))
   ((eq? (car goal) 'assuming)
    (prove-scoped (caddr goal) bindings (append (map (lambda(fact)(list 'rule fact '(and))) (scope-value (cadr goal) bindings)) context)))
   ((eq? (car goal) 'not) (if (null? (prove-scoped (cadr goal) bindings context)) (list bindings) '()))
   (else
    (flatmap (lambda(rule)
     (let* ((scope (make-scope)) (head (scoped (cadr rule) scope)) (body (scoped (caddr rule) scope))
            (next (scope-unify goal head bindings)))
      (if (eq? next 'failed) '() (prove-scoped body next context)))) context)))))
(define (scoped-query expression context)
 (let ((goal (scoped expression (make-scope))))
  (map (lambda(bindings)(scope-value goal bindings)) (prove-scoped goal '() context))))
(define family
 '((rule (parent alice bob) (and)) (rule (parent bob carol) (and))
   (rule (ancestor ?x ?y) (or (parent ?x ?y) (and (parent ?x ?z) (ancestor ?z ?y))))))`,
`(list (scoped-query '(ancestor alice ?x) family)
 (length (scoped-query '(assuming ((parent carol dora)) (ancestor alice dora)) family))
 (scoped-query '(ancestor alice dora) family))`,
'(((ancestor alice bob) (ancestor alice carol)) 1 ())');
