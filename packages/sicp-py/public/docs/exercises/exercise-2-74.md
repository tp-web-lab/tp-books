---
math: latexmath
---

Title
: Exercise 2.74

Prompt
:
    Insatiable Enterprises, Inc., is a highly decentralized conglomerate company consisting of a large number of independent divisions located all over the world. The company's computer facilities have just been interconnected by means of a clever network-interfacing scheme that makes the entire network appear to any user to be a single computer. Insatiable's president, in her first attempt to exploit the ability of the network to extract administrative information from division files, is dismayed to discover that, although all the division files have been implemented as data structures in Python, the particular data structure used varies from division to division. A meeting of division managers is hastily called to search for a strategy to integrate the files that will satisfy headquarters' needs while preserving the existing autonomy of the divisions. Show how such a strategy can be implemented with data-directed programming. As an example, suppose that each division's personnel records consist of a single file, which contains a set of records keyed on employees' names. The structure of the set varies from division to division. Furthermore, each employee's record is itself a set (structured differently from division to division) that contains information keyed under identifiers such as <code>address</code> and <code>salary</code>. In particular: 
    
    <ol><li> Implement for headquarters a <code>get_record</code>function that retrieves a specified employee's record from a specified personnel file. The function should be applicable to any division's file. Explain how the individual divisions' files should be structured. In particular, what type information must be supplied? </li><li> Implement for headquarters a <code>get_salary</code>function that returns the salary information from a given employee's record from any division's personnel file. How should the record be structured in order to make this operation work? </li><li> Implement for headquarters a <code>find_employee_record</code>function. This should search all the divisions' files for the record of a given employee and return the record. Assume that this function takes as arguments an employee's name and a linked list of all the divisions' files. </li><li> When Insatiable takes over a new company, what changes must be made in order to incorporate the new personnel information into the central system? </li></ol>
    
    Complete the requested functions above `run_exercise()`. Keep its demonstration as the entry point for the query and feedback.


Program
:
    ```python
    # Implement the requested functions above this demonstration.
    def run_exercise():
        files = [('A', {'Ada': {'salary': 100}}), ('B', [(120, 'Bob')])]
        return [get_salary(find_employee_record('Ada', files)), get_salary(find_employee_record('Bob', files)), find_employee_record('Eve', files)]
    ```

Query
: `run_exercise()`

Feedback
: `exercise-2-74.test.py`

Solution
:
    **TP proposed solution**

    ```python
    ::include{exercise-2-74.solution.py mode=raw}
    ```
