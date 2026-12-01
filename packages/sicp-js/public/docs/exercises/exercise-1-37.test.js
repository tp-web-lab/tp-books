describe("Exercise 1.37", () => {
  it("reproduces the supplied solution scenario", () => {
    chai.expect(JSON.stringify(run_exercise())).to.equal("0.6180339850173578");
  });
});
