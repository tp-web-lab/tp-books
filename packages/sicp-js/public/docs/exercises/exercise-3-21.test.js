describe("Exercise 3.21", () => {
  it("reproduces the supplied solution scenario", () => {
    chai.expect(JSON.stringify(run_exercise())).to.equal("[\"b\",null]");
  });
});
