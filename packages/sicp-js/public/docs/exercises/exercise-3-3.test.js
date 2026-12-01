describe("Exercise 3.3", () => {
  it("reproduces the supplied solution scenario", () => {
    chai.expect(JSON.stringify(run_exercise())).to.equal("\"Incorrect Password\"");
  });
});
