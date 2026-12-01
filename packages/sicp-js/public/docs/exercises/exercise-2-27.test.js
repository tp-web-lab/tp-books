describe("Exercise 2.27", () => {
  it("reproduces the supplied solution scenario", () => {
    chai.expect(JSON.stringify(run_exercise())).to.equal("[[4,[3,null]],[[2,[1,null]],null]]");
  });
});
