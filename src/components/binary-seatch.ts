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

export function binaryLocationFor<T>(arr: T[], target: T, compareFn: (a: T, b: T) => number): number {
  let left = 0;
  let right = arr.length;

  while (left < right) {
    const mid = Math.floor((left + right) / 2);
    const comparison = compareFn(arr[mid], target);

    if (comparison < 0) {
      left = mid + 1; // Search in the right half
    } else {
      right = mid; // Search in the left half
    }
  }
  return left; // Position to insert target
}

export function findIdInNumberArray(arr: number[], target: number): number {
  return binaryIndexOf(arr, target, (a, b) => a - b);
}

export function findIdInStringArray(arr: string[], target: string): number {
  return binaryIndexOf(arr, target, (a, b) => a.localeCompare(b));
}

export function addToBinarySortedNumberArray(arr: number[], target: number): number[] {
  const index = binaryLocationFor(arr, target, (a, b) => a - b);

  if (index < arr.length && arr[index] === target) {
    return arr; // Target already exists, no need to add
  }
  const newArr = arr.slice();
  newArr.splice(index, 0, target);
  return newArr;
}

export function addToBinarySortedStringArray(arr: string[], target: string): string[] {
  const index = binaryLocationFor(arr, target, (a, b) => a.localeCompare(b));
  if (index < arr.length && arr[index] === target) {
    return arr; // Target already exists, no need to add
  }
  const newArr = arr.slice();
  newArr.splice(index, 0, target);
  return newArr;
}

export function removeFromBinarySortedNumberArray(arr: number[], target: number): number[] {
  const index = binaryIndexOf(arr, target, (a, b) => a - b);
  if (index < 0) {
    return arr; // Target not found, nothing to remove
  }
  const newArr = arr.slice();
  newArr.splice(index, 1);
  return newArr;
}

export function removeFromBinarySortedStringArray(arr: string[], target: string): string[] {
  const index = binaryIndexOf(arr, target, (a, b) => a.localeCompare(b));
  if (index < 0) {
    return arr; // Target not found, nothing to remove
  }
  const newArr = arr.slice();
  newArr.splice(index, 1);
  return newArr;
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

export function compareSortedArrays<T>(arr1: T[], arr2: T[], compareFn: (a: T, b: T) => number): boolean {
  if (arr1.length !== arr2.length) {
    return false;
  }
  for (let i = 0; i < arr1.length; i++) {
    if (compareFn(arr1[i], arr2[i]) !== 0) {
      return false;
    }
  }
  return true;
}

export function compareSortedNumberArrays(arr1: number[], arr2: number[]): boolean {
  return compareSortedArrays(arr1, arr2, (a, b) => a - b);
}

export function compareSortedStringArrays(arr1: string[], arr2: string[]): boolean {
  return compareSortedArrays(arr1, arr2, (a, b) => a.localeCompare(b));
}
