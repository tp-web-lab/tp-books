describe("Exercise 2.18", () => {
  it("reproduces the supplied solution scenario", () => {
    chai.expect(JSON.stringify(run_exercise())).to.equal("[25,[16,[9,[5,[4,[1,null]]]]]]");
  });
});
