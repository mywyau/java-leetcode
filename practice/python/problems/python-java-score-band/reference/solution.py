class Solution:
    def band(self, score: int) -> str:
        if score >= 70:
            return "pass"
        if score >= 50:
            return "retry"
        return "review"
