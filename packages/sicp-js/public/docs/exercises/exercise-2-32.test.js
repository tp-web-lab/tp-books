describe("Exercise 2.32", () => {
  it("reproduces the supplied solution scenario", () => {
    chai.expect(JSON.stringify(run_exercise())).to.equal("[null,[[3,null],[[2,null],[[2,[3,null]],[[1,null],[[1,[3,null]],[[1,[2,null]],[[1,[2,[3,null]]],null]]]]]]]]");
  });
});
