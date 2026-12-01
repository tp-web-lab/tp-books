describe("Exercise 2.48", () => {
  it("reproduces the supplied solution scenario", () => {
    chai.expect(JSON.stringify(run_exercise())).to.equal("[[0,1],[1,1]]");
  });
});
