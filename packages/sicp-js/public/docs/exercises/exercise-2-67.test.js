describe("Exercise 2.67", () => {
  it("reproduces the supplied solution scenario", () => {
    chai.expect(JSON.stringify(run_exercise())).to.equal("[\"A\",[\"D\",[\"A\",[\"B\",[\"B\",[\"C\",[\"A\",null]]]]]]]");
  });
});
