export class Solution {
  isPalindrome(s: string): boolean {
    const alphanumeric = /[A-Za-z0-9]/;
    let left = 0;
    let right = s.length - 1;
    while (left < right) {
      if (!alphanumeric.test(s[left])) {
        left++;
      } else if (!alphanumeric.test(s[right])) {
        right--;
      } else {
        if (s[left].toLowerCase() !== s[right].toLowerCase()) {
          return false;
        }
        left++;
        right--;
      }
    }
    return true;
  }
}
