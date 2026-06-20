const PAD = 2;

/**
 * For each gap (a run of `false` between two `true` values), returns the list of
 * surrounding present-point indices to draw through: up to PAD points on each
 * side of the gap when available, otherwise as few as 1.
 *
 * [T,T,F,F,T,T,T,T,F,T] -> [[0,1,4,5], [6,7,9]]
 */
export function getGapSegments(values: boolean[]): number[][] {
  const segments: number[][] = [];
  let lastTrue: number | null = null;

  for (let i = 0; i < values.length; i++) {
    if (!values[i]) continue;

    if (lastTrue !== null && i - lastTrue > 1) {
      segments.push(buildSegment(values, lastTrue, i));
    }
    lastTrue = i;
  }

  return segments;
}

export function fillHolesWithPad(arr: boolean[]): boolean[] {
  return arr.map(
    (v, i) =>
      v ||
      (i >= 2 &&
        i < arr.length - 2 &&
        arr[i - 1] &&
        arr[i - 2] &&
        arr[i + 1] &&
        arr[i + 2]),
  );
}

function buildSegment(
  values: boolean[],
  left: number,
  right: number,
): number[] {
  const before: number[] = [];
  for (let i = left; i >= 0 && values[i] && before.length < PAD; i--) {
    before.unshift(i);
  }

  const after: number[] = [];
  for (
    let i = right;
    i < values.length && values[i] && after.length < PAD;
    i++
  ) {
    after.push(i);
  }

  return [...before, ...after];
}
