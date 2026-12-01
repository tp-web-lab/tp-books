---
math: latexmath
---

Title
: Exercise

Prompt
:
    Ben Bitdiddle has missed one meeting too many. Fearing that his habit of forgetting meetings could cost him his job, Ben decides to do something about it. He adds all the weekly meetings of the firm to the Gargle data base by asserting the following:
    
    ```scheme
    (meeting accounting (Monday 9am))
    (meeting administration (Monday 10am))
    (meeting computer (Wednesday 3pm))
    (meeting administration (Friday 1pm))
    ```
    
    Each of the above assertions is for a meeting of an entire division. Ben also adds an entry for the company-wide meeting that spans all the divisions. All of the company's employees attend this meeting.
    
    ```scheme
    (meeting whole-company (Wednesday 4pm))
    ```
    
    a. On Friday morning, Ben wants to query the data base for all the meetings that occur that day. What query should he use?
    b. Alyssa P. Hacker is unimpressed. She thinks it would be much more useful to be able to ask for her meetings by specifying her name. So she designs a rule that says that a person's meetings include all `whole-company` meetings plus all meetings of that person's division. Fill in the body of Alyssa's rule.
    
    ```scheme
    (rule (meeting-time ?person ?day-and-time)
          rule-body)
    ```
    
    c. Alyssa arrives at work on Wednesday morning and wonders what meetings she has to attend that day. Having defined the above rule, what query should she make to find this out?

Context
: [Original page](../26-4-4-logic-programming.md)

Source
: [Editable project](exercise-4-60.json)

Query
: `(run-exercise)`

Feedback
: exercise-4-60.test.scm

Solution
:
    **TP proposed solution**
    
    meeting-time joins an employee’s division to that division’s meeting, or uses a whole-company meeting. To list Wednesday meetings, constrain the day in the meeting fact; to list an employee’s meetings, query meeting-time and retain both alternatives. Duplicate derivations may need deduplication when the same meeting is reachable by multiple facts.
    
    ```scheme
    ::include{exercise-4-60.solution.scm mode=raw}
    ```
    
    Expected result:
    
    ```text
    (2 2)
    ```
