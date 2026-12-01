describe("Exercise 2.46", () => {
  it("reproduces the supplied solution scenario", () => {
    chai.expect(JSON.stringify(run_exercise())).to.equal("[4,6]");
  });
});
