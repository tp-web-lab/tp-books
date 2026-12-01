describe("Exercise 2.75", () => {
  it("reproduces the supplied solution scenario", () => {
    chai.expect(JSON.stringify(run_exercise())).to.equal("4.589053123706931");
  });
});
