/**
 * 计算数字数组中所有元素的和
 * @param {number[]} arr 数字数组
 * @returns {number} 所有元素之和
 */
function sumArray(arr) {
  if (!Array.isArray(arr)) {
    throw new TypeError('输入必须是数组');
  }
  return arr.reduce((sum, num) => sum + num, 0);
}

module.exports = { sumArray };
