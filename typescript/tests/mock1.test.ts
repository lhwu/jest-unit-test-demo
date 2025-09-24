import { each } from "../mock1";

const mockCallback = jest.fn((n) => 42 + n);

test("forEach mock function", () => {
  each([0, 1], mockCallback);
  console.log(mockCallback.mockImplementation());
  console.log(mockCallback.mock);
  // The mock function was called twice
  expect(mockCallback.mock.calls).toHaveLength(2);

  // The first argument of the first call to the function was 0
  expect(mockCallback.mock.calls[0][0]).toBe(0);

  // The first argument of the second call to the function was 1
  expect(mockCallback.mock.calls[1][0]).toBe(1);

  // The return value of the first call to the function was 42
  expect(mockCallback.mock.results[0].value).toBe(42);
});
