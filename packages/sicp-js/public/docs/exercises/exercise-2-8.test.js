describe("Exercise 2.8", () => {
  it("reproduces the supplied solution scenario", () => {
    chai.expect(JSON.stringify(run_exercise())).to.equal("\"[ -1.5 , 0.4 ]\"");
  });
});
