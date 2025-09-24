import { sum } from "../sum-ts";

test("adds 2 + 2 to equal 4", () => {
  expect(sum(2, 2)).toBe(4);
});

// describe("sum", () => {
//   test.only("this will be the only test that runs", () => {
//     expect(true).toBe(false);
//   });

//   test("this test will not run", () => {
//     expect("A").toBe("A");
//   });
// });
