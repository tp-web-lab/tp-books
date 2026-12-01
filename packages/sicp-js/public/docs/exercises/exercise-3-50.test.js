describe("Exercise 3.50", () => {
  it("reproduces the supplied solution scenario", () => {
    chai.expect(JSON.stringify(run_exercise())).to.equal("[1,[3,[5,[7,[9,null]]]]]");
  });
});
