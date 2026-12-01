describe("Exercise 2.21", () => {
  it("reproduces the supplied solution scenario", () => {
    chai.expect(JSON.stringify(run_exercise())).to.equal("[1,[4,[9,[16,null]]]]");
  });
});
