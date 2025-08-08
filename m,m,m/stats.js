// stats.js

function parseNums(numsStr) {
  if (!numsStr) throw new Error('nums are required.');
  const nums = numsStr.split(',').map(n => {
    const val = Number(n);
    if (isNaN(val)) throw new Error(`${n} is not a number.`);
    return val;
  });
  return nums;
}

function mean(nums) {
  if (!nums.length) throw new Error('nums are required.');
  return nums.reduce((a, b) => a + b, 0) / nums.length;
}

function median(nums) {
  if (!nums.length) throw new Error('nums are required.');
  nums = [...nums].sort((a, b) => a - b);
  const mid = Math.floor(nums.length / 2);
  if (nums.length % 2 === 0) {
    return (nums[mid - 1] + nums[mid]) / 2;
  } else {
    return nums[mid];
  }
}

function mode(nums) {
  if (!nums.length) throw new Error('nums are required.');
  const freq = {};
  let maxFreq = 0;
  let modeVal = nums[0];
  for (let n of nums) {
    freq[n] = (freq[n] || 0) + 1;
    if (freq[n] > maxFreq) {
      maxFreq = freq[n];
      modeVal = n;
    }
  }
  return modeVal;
}

module.exports = { parseNums, mean, median, mode };
