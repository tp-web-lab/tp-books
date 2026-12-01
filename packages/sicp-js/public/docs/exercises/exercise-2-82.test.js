describe("Exercise 2.82", () => {
  it("reproduces the supplied solution scenario", () => {
    chai.expect(JSON.stringify(run_exercise())).to.equal("[\"complex\",[\"complex\",[\"rectangular\",[15,6]]]]");
  });
});
