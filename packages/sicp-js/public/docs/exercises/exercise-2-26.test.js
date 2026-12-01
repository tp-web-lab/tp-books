describe("Exercise 2.26", () => {
  it("reproduces the supplied solution scenario", () => {
    chai.expect(JSON.stringify(run_exercise())).to.equal("[[1,[2,[3,null]]],[[4,[5,[6,null]]],null]]");
  });
});
