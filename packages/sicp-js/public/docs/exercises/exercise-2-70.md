---
math: latexmath
---

Title
: Exercise 2.70

Prompt
:
    The following eight-symbol alphabet with associated relative frequencies was designed to efficiently encode the lyrics of 1950s rock songs. (Note that the "symbols" of an "alphabet" need not be individual letters.) 
    
    <table><tr><td> A </td><td> 2 </td><td> </td><td> NA </td><td> 16 </td></tr><tr><td> BOOM </td><td> 1 </td><td> </td><td> SHA </td><td> 3 </td></tr><tr><td> GET </td><td> 2 </td><td> </td><td> YIP </td><td> 9 </td></tr><tr><td> JOB </td><td> 2 </td><td> </td><td> WAH </td><td> 1 </td></tr></table>
    
     Use <code>generate_huffman_tree</code> (exercise <a href="../2.3.4.md#ex-2.69">2.69</a>) to generate a corresponding Huffman tree, and use <code>encode</code> (exercise <a href="../2.3.4.md#ex-2.68">2.68</a>) to encode the following message: 
    
    <table><tr><td>Get a job</td></tr><tr><td>Sha na na na na na na na na</td></tr><tr><td>Get a job</td></tr><tr><td>Sha na na na na na na na na</td></tr><tr><td>Wah yip yip yip yip yip yip yip yip yip</td></tr><tr><td>Sha boom</td></tr></table>
    
     How many bits are required for the encoding? What is the smallest number of bits that would be needed to encode this song if we used a fixed-length code for the eight-symbol alphabet?

Program
:
    ```javascript
    function run_exercise() {
      throw new Error("Implement this exercise");
    }
    ```

Query
: `run_exercise()`

Feedback
: `exercise-2-70.test.js`

Solution
:
    **SICP proposed solution**

    ```javascript
    ::include{exercise-2-70.solution.js mode=raw}
    ```

    <span id="example-2.3.4-14"></span>
    
    
    
    ```javascript
    const lyrics_frequencies = 	  
        list(list("A", 2),
             list("NA", 16),
             list("BOOM", 1),
             list("SHA", 3),
             list("GET", 2),
             list("YIP", 9),
             list("JOB", 2),
             list("WAH", 2));
    const lyrics_tree = generate_huffman_tree(lyrics_frequencies);
    const lyrics = list(
        'GET', 'A', 'JOB',
        'SHA', 'NA', 'NA', 'NA', 'NA', 'NA', 'NA', 'NA', 'NA',
        'GET', 'A', 'JOB', 'SHA', 'NA', 'NA', 'NA', 'NA', 'NA', 
        'NA', 'NA', 'NA', 'WAH', 'YIP', 'YIP', 'YIP', 'YIP',
        'YIP', 'YIP', 'YIP', 'YIP', 'YIP', 'SHA', 'BOOM'
       );
     
    length(encode(lyrics, lyrics_tree));
    // 84
    ```
    
     We have an alphabet of <tp-math value="n = 8"></tp-math> symbols, and a message of <tp-math value="m = 36"></tp-math> symbols. Then the minimum number of bits to encode a specific symbol using a fixed-length code is <tp-math value="\lceil \log_2{n} \rceil = 3"></tp-math>. Thus the minimum number of bits to encode all the lyrics is <tp-math value="m \lceil\log_2{n}\rceil = 36 \times 3 = 108"></tp-math>.
