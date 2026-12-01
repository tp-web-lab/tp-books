#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <math.h>
typedef struct Value V; typedef struct Env E; typedef V *(*Body)(E*);
struct Value { int tag, op; double number; char *text; V *a,*d,*parameters; E *env; Body body; };
struct Env { V *bindings; E *parent; };
enum { NIL, BOOL, NUM, STRING, SYMBOL, PAIR, CLOSURE, PRIMITIVE, END };
static V nil_value={.tag=NIL}, yes_value={.tag=BOOL,.number=1}, no_value={.tag=BOOL}, eof_value={.tag=END};
#define nil (&nil_value)
#define yes (&yes_value)
#define no (&no_value)
static void fail(const char *message) { fprintf(stderr,"%s\n",message); exit(1); }
static V *alloc(int tag){ V *v=calloc(1,sizeof(V)); if(!v)fail("Out of memory");v->tag=tag;return v; }
static V *number(double x){V*v=alloc(NUM);v->number=x;return v;}
static V *text(int tag,const char*s){V*v=alloc(tag);v->text=malloc(strlen(s)+1);strcpy(v->text,s);return v;}
static V *cons(V*a,V*d){V*v=alloc(PAIR);v->a=a;v->d=d;return v;}
static V *car(V*v){if(v->tag!=PAIR)fail("car: expected pair");return v->a;}
static V *cdr(V*v){if(v->tag!=PAIR)fail("cdr: expected pair");return v->d;}
static int truth(V*v){return v!=no;}
static V *boolean(int b){return b?yes:no;}
static int equal(V*a,V*b){if(a==b)return 1;if(a->tag!=b->tag)return 0;switch(a->tag){case NUM:case BOOL:return a->number==b->number;case STRING:case SYMBOL:return !strcmp(a->text,b->text);case PAIR:return equal(a->a,b->a)&&equal(a->d,b->d);default:return 0;}}
static double numeric(V*v){if(v->tag!=NUM)fail("Expected number");return v->number;}
static E *environment(E*parent){E*e=calloc(1,sizeof(E));e->bindings=nil;e->parent=parent;return e;}
static V *binding(E*e,const char*name){for(;e;e=e->parent)for(V*p=e->bindings;p!=nil;p=p->d)if(!strcmp(p->a->a->text,name))return p->a;fail("Unbound variable");return nil;}
static V *lookup(E*e,const char*n){return binding(e,n)->d;}
static V *define(E*e,const char*n,V*v){for(V*p=e->bindings;p!=nil;p=p->d)if(!strcmp(p->a->a->text,n)){p->a->d=v;return text(SYMBOL,"ok");}e->bindings=cons(cons(text(SYMBOL,n),v),e->bindings);return text(SYMBOL,"ok");}
static V *assign(E*e,const char*n,V*v){binding(e,n)->d=v;return text(SYMBOL,"ok");}
static V *closure(E*e,V*p,Body b){V*v=alloc(CLOSURE);v->env=e;v->parameters=p;v->body=b;return v;}
static void print_value(V*v,int quoted){switch(v->tag){case NIL:printf("()");break;case BOOL:printf(v==no?"#f":"#t");break;case NUM:printf("%.15g",v->number);break;case SYMBOL:printf("%s",v->text);break;case STRING:if(quoted)putchar('"');printf("%s",v->text);if(quoted)putchar('"');break;case PAIR:putchar('(');while(v->tag==PAIR){print_value(v->a,quoted);v=v->d;if(v->tag==PAIR)putchar(' ');}if(v!=nil){printf(" . ");print_value(v,quoted);}putchar(')');break;case END:printf("#<eof>");break;default:printf("#<procedure>");}}
static int peek(void){int c=getchar();if(c!=EOF)ungetc(c,stdin);return c;}
static void whitespace(void){for(;;){int c=peek();if(c==' '||c=='\n'||c=='\t'||c=='\r')getchar();else if(c==';'){while((c=getchar())!=EOF&&c!='\n');}else return;}}
static V *read_value(void);
static V *read_tail(void){whitespace();int c=peek();if(c==')'){getchar();return nil;}if(c==EOF)fail("Unclosed list");if(c=='.'){getchar();V*d=read_value();whitespace();if(getchar()!=')')fail("Expected closing parenthesis");return d;}V*a=read_value();return cons(a,read_tail());}
static V *read_value(void){whitespace();int c=getchar();if(c==EOF)return &eof_value;if(c=='(')return read_tail();if(c=='\'')return cons(text(SYMBOL,"quote"),cons(read_value(),nil));char buffer[8192];int n=0;if(c=='"'){while((c=getchar())!='"'){if(c==EOF||n>=8190)fail("Invalid string");if(c=='\\'){c=getchar();if(c=='n')c='\n';}buffer[n++]=(char)c;}buffer[n]=0;return text(STRING,buffer);}buffer[n++]=(char)c;while((c=peek())!=EOF&&c!='('&&c!=')'&&c!=' '&&c!='\n'&&c!='\t'&&c!='\r'){if(n>=8190)fail("Token too long");buffer[n++]=(char)getchar();}buffer[n]=0;if(!strcmp(buffer,"#t"))return yes;if(!strcmp(buffer,"#f"))return no;char*end;double x=strtod(buffer,&end);return *end?text(SYMBOL,buffer):number(x);}
static const char *names[]={"car","cdr","cons","null?","pair?","list","+","-","*","/","=","<",">","eq?","equal?","not","display","newline","read","write","caar","cdar","caadr","cdadr","cadr","caddr","cddr","cdddr","cadddr","number?","symbol?","string?","boolean?","set-car!","set-cdr!","error","eof-object?","underlying-apply","remainder","abs","sqrt","<=",">=","even?","odd?","memq","assq"};
static V *call(V*proc,V*args);
static V *primitive(int op,V*xs){V*a=xs==nil?nil:car(xs),*rest=xs==nil?nil:cdr(xs),*b=rest==nil?nil:car(rest);double x;switch(op){
case 0:return car(a);case 1:return cdr(a);case 2:return cons(a,b);case 3:return boolean(a==nil);case 4:return boolean(a->tag==PAIR);case 5:return xs;
case 6:case 8:x=op==6?0:1;for(V*p=xs;p!=nil;p=cdr(p)){double y=numeric(car(p));x=op==6?x+y:x*y;}return number(x);
case 7:case 9:x=numeric(a);if(rest==nil)return number(op==7?-x:1/x);for(V*p=rest;p!=nil;p=cdr(p)){double y=numeric(car(p));x=op==7?x-y:x/y;}return number(x);
case 10:return boolean(numeric(a)==numeric(b));case 11:return boolean(numeric(a)<numeric(b));case 12:return boolean(numeric(a)>numeric(b));case 13:return boolean(a==b || (a->tag==NUM&&b->tag==NUM&&a->number==b->number) || (a->tag==SYMBOL&&b->tag==SYMBOL&&!strcmp(a->text,b->text)));case 14:return boolean(equal(a,b));case 15:return boolean(!truth(a));case 16:print_value(a,0);return nil;case 17:putchar('\n');return nil;case 18:return read_value();case 19:print_value(a,1);return nil;
case 20:return car(car(a));case 21:return cdr(car(a));case 22:return car(car(cdr(a)));case 23:return cdr(car(cdr(a)));case 24:return car(cdr(a));case 25:return car(cdr(cdr(a)));case 26:return cdr(cdr(a));case 27:return cdr(cdr(cdr(a)));case 28:return car(cdr(cdr(cdr(a))));
case 29:return boolean(a->tag==NUM);case 30:return boolean(a->tag==SYMBOL);case 31:return boolean(a->tag==STRING);case 32:return boolean(a->tag==BOOL);case 33:if(a->tag!=PAIR)fail("set-car!: expected pair");a->a=b;return nil;case 34:if(a->tag!=PAIR)fail("set-cdr!: expected pair");a->d=b;return nil;case 35:print_value(a,0);fail("Scheme error");return nil;case 36:return boolean(a->tag==END);case 37:return call(a,b);case 38:return number(fmod(numeric(a),numeric(b)));case 39:return number(fabs(numeric(a)));case 40:return number(sqrt(numeric(a)));case 41:return boolean(numeric(a)<=numeric(b));case 42:return boolean(numeric(a)>=numeric(b));case 43:return boolean(fmod(numeric(a),2)==0);case 44:return boolean(fmod(numeric(a),2)!=0);case 45:for(V*p=b;p!=nil;p=cdr(p))if(equal(a,car(p)))return p;return no;
case 46:for(V*p=b;p!=nil;p=cdr(p)){V*entry=car(p);if(equal(a,car(entry)))return entry;}return no;
default:fail("Unknown primitive");return nil;}}
static V *call(V*proc,V*args){if(proc->tag==PRIMITIVE)return primitive(proc->op,args);if(proc->tag!=CLOSURE)fail("Not a procedure");E*e=environment(proc->env);V*p=proc->parameters;while(p->tag==PAIR){if(args==nil)fail("Too few arguments");define(e,car(p)->text,car(args));p=cdr(p);args=cdr(args);}if(p->tag==SYMBOL)define(e,p->text,args);else if(args!=nil)fail("Too many arguments");return proc->body(e);}
static E *initial_environment(void){E*e=environment(NULL);for(unsigned i=0;i<sizeof(names)/sizeof(*names);i++){V*v=alloc(PRIMITIVE);v->op=(int)i;define(e,names[i],v);}define(e,"true",yes);define(e,"false",no);return e;}
