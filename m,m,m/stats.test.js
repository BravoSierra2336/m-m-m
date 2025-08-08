// stats.test.js
const { mean, median, mode } = require('./stats');

describe('mean', () => {
  test('calculates mean of numbers', () => {
    expect(mean([1, 2, 3, 4])).toBe(2.5);
    expect(mean([5])).toBe(5);
  });
  test('throws error for empty array', () => {
    expect(() => mean([])).toThrow('nums are required.');
  });
});

describe('median', () => {
  test('calculates median of odd length', () => {
    expect(median([1, 3, 2])).toBe(2);
  });
  test('calculates median of even length', () => {
    expect(median([1, 2, 3, 4])).toBe(2.5);
  });
  test('throws error for empty array', () => {
    expect(() => median([])).toThrow('nums are required.');
  });
});

describe('mode', () => {
  test('calculates mode', () => {
    expect(mode([1, 2, 2, 3])).toBe(2);
    expect(mode([5, 5, 5, 1])).toBe(5);
  });
  test('throws error for empty array', () => {
    expect(() => mode([])).toThrow('nums are required.');
  });
});
