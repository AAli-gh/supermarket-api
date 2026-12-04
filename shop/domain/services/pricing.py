from shop.domain.value_objects.discount import DiscountPercent
from shop.domain.value_objects.money import Toman


def discounted_price(price: Toman, discount: DiscountPercent) -> Toman:
    """Return the final price, rounding fractional tomans to the nearest toman.

    The calculation uses integer arithmetic only; half-toman values round up.
    """
    if not isinstance(price, Toman):
        raise TypeError("price must be a Toman value object.")
    if not isinstance(discount, DiscountPercent):
        raise TypeError("discount must be a DiscountPercent value object.")

    numerator = price.amount * (100 - discount.value)
    final_amount = (numerator + 50) // 100
    return Toman(final_amount)
