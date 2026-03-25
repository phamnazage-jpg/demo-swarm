const { sumArray } = require('./utils');

describe('sumArray', () => {
  test('计算普通数组的和', () => {
    expect(sumArray([1, 2, 3, 4, 5])).toBe(15);
  });

  test('计算空数组返回 0', () => {
    expect(sumArray([])).toBe(0);
  });

  test('计算包含负数的数组', () => {
    expect(sumArray([-1, -2, -3])).toBe(-6);
  });

  test('计算包含零的数组', () => {
    expect(sumArray([0, 1, 2, 3])).toBe(6);
  });

  test('计算包含小数和负数的混合数组', () => {
    expect(sumArray([1.5, -0.5, 2.5])).toBe(3.5);
  });

  test('单元素数组', () => {
    expect(sumArray([42])).toBe(42);
  });

  test('非数组输入抛出错误', () => {
    expect(() => sumArray('not an array')).toThrow(TypeError);
    expect(() => sumArray(123)).toThrow(TypeError);
    expect(() => sumArray(null)).toThrow(TypeError);
  });
});
