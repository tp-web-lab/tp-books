describe("Exercise 3.4", () => {
  it("reproduces the supplied solution scenario", () => {
    chai.expect(JSON.stringify(run_exercise())).to.equal("\"calling the cops because you have exceeded the max no of failed attempts\"");
  });
});
