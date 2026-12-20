export class Solution {
  isPalindrome(text: string): boolean {
    function matches(left: number, right: number): boolean {
      return left >= right || (text[left] === text[right] && matches(left + 1, right - 1));
    }
    return matches(0, text.length - 1);
  }
}
