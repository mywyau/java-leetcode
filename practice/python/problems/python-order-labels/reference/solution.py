def create_labels(order_ids: list[int]) -> list[str]:
    return [f"Label for {order_id}" for order_id in order_ids]
