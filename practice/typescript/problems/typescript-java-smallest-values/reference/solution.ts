export class Solution {
  smallest(values: number[], k: number): number[] {
    const heap = [...values];

    function siftDown(root: number): void {
      while (2 * root + 1 < heap.length) {
        let child = 2 * root + 1;
        const rightChild = child + 1;
        if (rightChild < heap.length && heap[rightChild] < heap[child]) {
          child = rightChild;
        }
        if (heap[root] <= heap[child]) {
          return;
        }
        [heap[root], heap[child]] = [heap[child], heap[root]];
        root = child;
      }
    }

    for (let root = Math.floor(heap.length / 2) - 1; root >= 0; root--) {
      siftDown(root);
    }

    const result: number[] = [];
    while (result.length < k && heap.length > 0) {
      result.push(heap[0]);
      const last = heap.pop();
      if (heap.length > 0 && last !== undefined) {
        heap[0] = last;
        siftDown(0);
      }
    }
    return result;
  }
}
