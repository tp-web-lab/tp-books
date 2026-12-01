describe("Exercise 2.28", () => {
  it("reproduces the supplied solution scenario", () => {
    chai.expect(JSON.stringify(run_exercise())).to.equal("[1,[2,[3,[4,[1,[2,[3,[4,null]]]]]]]]");
  });
});
