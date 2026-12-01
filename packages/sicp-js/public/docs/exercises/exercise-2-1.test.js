describe("Exercise 2.1", () => {
  it("reproduces the supplied solution scenario", () => {
    chai.expect(JSON.stringify(run_exercise())).to.equal("[-3,4]");
  });
});
