(load-project "/reference.scm")

(define (execute exp) (apply (eval (predicate exp)) (args exp)))
(define (assert! statement) (add-rule-or-assertion! (query-syntax-process statement)))
(define (answers query)
 (let ((q (query-syntax-process query)))
  (let loop ((stream (qeval q (singleton-stream '()))))
   (if (stream-null? stream) '()
    (cons (instantiate q (stream-car stream) (lambda(v f)(contract-question-mark v))) (loop (stream-cdr stream)))))))
(assert! '(rule (same ?x ?x)))
(for-each assert! '(
(address (Bitdiddle Ben) (Slumerville (Ridge Road) 10))
(job (Bitdiddle Ben) (computer wizard))
(salary (Bitdiddle Ben) 60000)
))
(for-each assert! '(
(address (Hacker Alyssa P) (Cambridge (Mass Ave) 78))
(job (Hacker Alyssa P) (computer programmer))
(salary (Hacker Alyssa P) 40000)
(supervisor (Hacker Alyssa P) (Bitdiddle Ben))

(address (Fect Cy D) (Cambridge (Ames Street) 3))
(job (Fect Cy D) (computer programmer))
(salary (Fect Cy D) 35000)
(supervisor (Fect Cy D) (Bitdiddle Ben))

(address (Tweakit Lem E) (Boston (Bay State Road) 22))
(job (Tweakit Lem E) (computer technician))
(salary (Tweakit Lem E) 25000)
(supervisor (Tweakit Lem E) (Bitdiddle Ben))
))
(for-each assert! '(
(address (Reasoner Louis) (Slumerville (Pine Tree Road) 80))
(job (Reasoner Louis) (computer programmer trainee))
(salary (Reasoner Louis) 30000)
(supervisor (Reasoner Louis) (Hacker Alyssa P))
))
(for-each assert! '(
(supervisor (Bitdiddle Ben) (Warbucks Oliver))

(address (Warbucks Oliver) (Swellesley (Top Heap Road)))
(job (Warbucks Oliver) (administration big wheel))
(salary (Warbucks Oliver) 150000)
))
(for-each assert! '(
(address (Scrooge Eben) (Weston (Shady Lane) 10))
(job (Scrooge Eben) (accounting chief accountant))
(salary (Scrooge Eben) 75000)
(supervisor (Scrooge Eben) (Warbucks Oliver))

(address (Cratchet Robert) (Allston (N Harvard Street) 16))
(job (Cratchet Robert) (accounting scrivener))
(salary (Cratchet Robert) 18000)
(supervisor (Cratchet Robert) (Scrooge Eben))
))
(for-each assert! '(
(address (Aull DeWitt) (Slumerville (Onion Square) 5))
(job (Aull DeWitt) (administration secretary))
(salary (Aull DeWitt) 25000)
(supervisor (Aull DeWitt) (Warbucks Oliver))
))
(for-each assert! '(
(can-do-job (computer wizard) (computer programmer))
(can-do-job (computer wizard) (computer technician))
))
(for-each assert! '(
(can-do-job (computer programmer)
            (computer programmer trainee))
))
(for-each assert! '(
(can-do-job (administration secretary)
            (administration big wheel))
))
(assert! '(rule (lives-near ?person-1 ?person-2)
      (and (address ?person-1 (?town . ?rest-1))
           (address ?person-2 (?town . ?rest-2))
           (not (same ?person-1 ?person-2)))))(for-each assert! '((son Adam Cain) (son Cain Enoch) (son Enoch Irad) (son Irad Mehujael) (son Mehujael Methushael) (son Methushael Lamech) (wife Lamech Ada) (son Ada Jabal) (son Ada Jubal)))
(assert! '(rule (child ?parent ?child) (or (son ?parent ?child) (and (wife ?parent ?wife) (son ?wife ?child)))))
(assert! '(rule (grandson ?grandparent ?child) (and (child ?grandparent ?parent) (child ?parent ?child))))

(define (run-exercise)
  (answers '(grandson Cain ?who)))

(run-exercise)
