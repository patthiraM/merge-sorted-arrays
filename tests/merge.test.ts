import { merge } from '../src/merge';

describe('merge', () => {
  test('merges standard sorted arrays into ascending order', () => {
    const c1 = [1, 4, 7];
    const c2 = [2, 5, 8];
    const c3 = [9, 6, 3, 0];

    expect(merge(c1, c2, c3)).toEqual([0, 1, 2, 3, 4, 5, 6, 7, 8, 9]);
  });

  test('handles empty arrays', () => {
    expect(merge([], [], [])).toEqual([]);
    expect(merge([1, 2], [], [])).toEqual([1, 2]);
    expect(merge([], [0, 3], [])).toEqual([0, 3]);
    expect(merge([], [], [3, 2, 1, 0])).toEqual([0, 1, 2, 3]);
  });

  test('handles duplicate values across arrays', () => {
    const c1 = [0, 2, 2, 5];
    const c2 = [1, 2, 5];
    const c3 = [6, 2, 0];

    expect(merge(c1, c2, c3)).toEqual([0, 0, 1, 2, 2, 2, 2, 5, 5, 6]);
  });

  test('handles arrays of unequal lengths', () => {
    const c1 = [10];
    const c2 = [0, 1, 2, 3, 4];
    const c3 = [5];

    expect(merge(c1, c2, c3)).toEqual([0, 1, 2, 3, 4, 5, 10]);
  });

  test('does not mutate input arrays', () => {
    const c1 = [1, 3];
    const c2 = [2, 4];
    const c3 = [6, 5];

    merge(c1, c2, c3);

    expect(c1).toEqual([1, 3]);
    expect(c2).toEqual([2, 4]);
    expect(c3).toEqual([6, 5]);
  });
});
