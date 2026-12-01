function run_exercise() {
  // Prerequisites used by this example (explicit local definitions).
  const math_sqrt = Math.sqrt;
  
  function display(x) { console.log(x); return x; }
  
  function make_monitored(f) {
      let counter = 0; //initialized to 0
      function mf(cmd) {
          if (cmd === "how many calls") {
              return counter;
          } else if (cmd === "reset count") {
              counter = 0;
              return counter;
          } else {
              counter = counter + 1;
              return f(cmd);
          }
      }
      return mf;
  }
  
  const s = make_monitored(math_sqrt);
  s(100);
  display(s("how many calls"));
  s(5);
  return (display(s("how many calls")));
}
