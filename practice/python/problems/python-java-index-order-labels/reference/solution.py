class Solution:
    def index_labels(self, order_ids: list[int], labels: list[str]) -> dict[int, str]:
        return dict(zip(order_ids, labels))
