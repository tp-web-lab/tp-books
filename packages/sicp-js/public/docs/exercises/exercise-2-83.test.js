describe("Exercise 2.83", () => {
  it("reproduces the supplied solution scenario", () => {
    chai.expect(JSON.stringify(run_exercise())).to.equal("[\"rational\",[2,1]]");
  });
});
