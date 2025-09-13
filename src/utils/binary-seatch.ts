export function binaryIndexOf<T>(arr: T[], target: T, compareFn: (a: T, b: T) => number): number {
  let left = 0;
  let right = arr.length - 1;

  while (left <= right) {
    const mid = Math.floor((left + right) / 2);
    const comparison = compareFn(arr[mid], target);

    if (comparison === 0) {
      return mid; // Target found
    } else if (comparison < 0) {
      left = mid + 1; // Search in the right half
    } else {
      right = mid - 1; // Search in the left half
    }
  }
  return -1; // Target not found
}

export function isInNumberArray(arr: number[], target: number): boolean {
  return binaryIndexOf(arr, target, (a, b) => a - b) >= 0;
}

export function isInStringArray(arr: string[], target: string): boolean {
  return binaryIndexOf(arr, target, (a, b) => a.localeCompare(b)) >= 0;
}

export function sortNumberArray(arr: number[]): number[] {
  return arr.slice().sort((a, b) => a - b);
}

export function sortStringArray(arr: string[]): string[] {
  return arr.slice().sort((a, b) => a.localeCompare(b));
}
