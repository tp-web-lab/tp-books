// Prerequisites used by this example (explicit local definitions).
function list(...xs) { return xs.reduceRight((ys,x)=>pair(x,ys),null); }

function pair(x,y) { return [x,y]; }

const nouns = list("noun", "student", "professor", "cat", "class");

const verbs = list("verb", "studies", "lectures", "eats", "sleeps");

const articles = list("article", "the", "a");
