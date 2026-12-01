describe("Exercise 2.40", () => {
  it("reproduces the supplied solution scenario", () => {
    chai.expect(JSON.stringify(run_exercise())).to.equal("[[2,[1,[3,null]]],[[3,[2,[5,null]]],[[4,[1,[5,null]]],[[4,[3,[7,null]]],[[5,[2,[7,null]]],[[6,[1,[7,null]]],[[6,[5,[11,null]]],null]]]]]]]");
  });
});
