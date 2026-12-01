from heapq import heappush,heappop
from itertools import count
class Agenda:
    def __init__(self):self.time=0;self.events=[];self.sequence=count()
    def after(self,delay,action):heappush(self.events,(self.time+delay,next(self.sequence),action))
    def propagate(self):
        while self.events:
            self.time,_,action=heappop(self.events);action()
class Wire:
    def __init__(self):self.signal=0;self.actions=[]
    def set(self,value):
        if value not in (0,1):raise ValueError('A wire carries 0 or 1')
        if value!=self.signal:
            self.signal=value
            for action in self.actions[:]:action()
    def add_action(self,action):self.actions.append(action);action()
def gate(agenda,operation,inputs,output,delay):
    def action():
        value=operation(*(wire.signal for wire in inputs))
        agenda.after(delay,lambda:output.set(value))
    for wire in inputs:wire.add_action(action)
def inverter(a,x,y):gate(a,lambda v:1-v,[x],y,2)
def and_gate(a,x,y,z):gate(a,lambda x,y:x&y,[x,y],z,3)
def or_gate(a,x,y,z):gate(a,lambda x,y:x|y,[x,y],z,5)
def half_adder(a,x,y,s,c):
    d,e=Wire(),Wire();or_gate(a,x,y,d);and_gate(a,x,y,c);inverter(a,c,e);and_gate(a,d,e,s)
def full_adder(a,x,y,carry,s,out):
    t,c1,c2=Wire(),Wire(),Wire();half_adder(a,y,carry,t,c1);half_adder(a,x,t,s,c2);or_gate(a,c1,c2,out)
# De Morgan: two input inverters, AND, then an output inverter.
# The longest propagation path is 2*inverter_delay + and_gate_delay = 7.
def or_gate(a,x,y,z):
    nx,ny,conjunction=Wire(),Wire(),Wire();inverter(a,x,nx);inverter(a,y,ny);and_gate(a,nx,ny,conjunction);inverter(a,conjunction,z)
def run_exercise():
    values=[]
    for x in (0,1):
        for y in (0,1):
            a=Agenda();u,v,out=Wire(),Wire(),Wire();or_gate(a,u,v,out);u.set(x);v.set(y);a.propagate();values.append(out.signal)
    return values
