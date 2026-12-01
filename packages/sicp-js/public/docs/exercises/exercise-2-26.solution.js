function run_exercise() {
  // Prerequisites used by this example (explicit local definitions).
  function list(...xs) { return xs.reduceRight((ys,x)=>pair(x,ys),null); }
  
  function pair(x,y) { return [x,y]; }
  
  const x = list(1, 2, 3);
  
  const y = list(4, 5, 6);
  return (list(x, y));
}
