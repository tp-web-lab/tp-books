function run_exercise() {
  // Prerequisites used by this example (explicit local definitions).
  function display(x) { console.log(x); return x; }
  
  let state = 2;
  
  function rand(symbol) {
      if (symbol === "reset") {
          return new_state => {
                     state = new_state;
                 };
      } else {
          // symbol is "generate"
          state = (state * 1010) % 1101;
          return state;
      } 
  }
  
  display(rand("generate"));
  display(rand("generate"));
  display(rand("generate"));
  
  // This should display 919, 47, 127
  
  rand("reset")(2);
  
  // State is reset to 2 again
  
  display(rand("generate"));
  display(rand("generate"));
  return (display(rand("generate")));
}
