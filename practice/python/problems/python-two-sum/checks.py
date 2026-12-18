from unittest import TestCase

from solution import Solution


class Checks(TestCase):
    def test_returns_two_distinct_indices(self):
        for nums, target in [([3, 2, 4], 6), ([3, 3], 6), ([-5, 7, 0, 2], -3), ([0, 4, 0], 0)]:
            with self.subTest(nums=nums, target=target):
                indices = Solution().two_sum(nums.copy(), target)
                self.assertEqual(len(indices), 2)
                first, second = indices
                self.assertNotEqual(first, second)
                self.assertTrue(0 <= first < len(nums) and 0 <= second < len(nums))
                self.assertEqual(nums[first] + nums[second], target)
