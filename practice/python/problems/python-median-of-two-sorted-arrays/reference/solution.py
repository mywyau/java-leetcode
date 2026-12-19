class Solution:
    def find_median_sorted_arrays(self, nums1: list[int], nums2: list[int]) -> float:
        if len(nums1) > len(nums2):
            nums1, nums2 = nums2, nums1
        size = len(nums1) + len(nums2)
        left, right = 0, len(nums1)
        while left <= right:
            i = (left + right) // 2
            j = (size + 1) // 2 - i
            a_left = nums1[i - 1] if i > 0 else float("-inf")
            a_right = nums1[i] if i < len(nums1) else float("inf")
            b_left = nums2[j - 1] if j > 0 else float("-inf")
            b_right = nums2[j] if j < len(nums2) else float("inf")

            if a_left > b_right:
                right = i - 1
            elif b_left > a_right:
                left = i + 1
            else:
                lower = max(a_left, b_left)
                return lower if size % 2 else (lower + min(a_right, b_right)) / 2
        raise ValueError("Expected sorted arrays")
