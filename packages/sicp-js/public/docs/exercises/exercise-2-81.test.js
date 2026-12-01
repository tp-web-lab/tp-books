describe("Exercise 2.81", () => {
  it("reproduces the supplied solution scenario", () => {
    chai.expect(JSON.stringify(run_exercise())).to.equal("[\"javascript_number\",54.598150033144236]");
  });
});
