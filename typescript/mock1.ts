export const each = (nums: number[], func: Function) => {
  nums.forEach((num) => {
    func(num);
  });
};
