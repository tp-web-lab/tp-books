describe("Exercise 2.36", () => {
  it("reproduces the supplied solution scenario", () => {
    chai.expect(JSON.stringify(run_exercise())).to.equal("[22,[26,[30,null]]]");
  });
});
