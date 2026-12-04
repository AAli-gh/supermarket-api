from shop.domain.services.pricing import discounted_price
from shop.domain.value_objects.discount import DiscountPercent
from shop.domain.value_objects.money import Toman


def calculate_product_price(price_toman: int, discount_percent: int = 0) -> int:
    """Application entry point for calculating a catalog item's payable price."""
    result = discounted_price(Toman(price_toman), DiscountPercent(discount_percent))
    return result.amount
