describe("Exercise 2.53", () => {
  it("reproduces the supplied solution scenario", () => {
    chai.expect(JSON.stringify(run_exercise())).to.equal("[\"shoes\",[\"blue\",[\"socks\",null]]]");
  });
});
