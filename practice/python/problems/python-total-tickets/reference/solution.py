def total_tickets(daily_sales: list[int]) -> int:
    total = 0
    for count in daily_sales:
        total += count
    return total
