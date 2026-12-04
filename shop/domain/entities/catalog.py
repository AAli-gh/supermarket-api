from dataclasses import dataclass

from shop.domain.value_objects.discount import DiscountPercent
from shop.domain.value_objects.money import Toman
from shop.domain.value_objects.product_identifiers import Barcode, SKU
from shop.domain.value_objects.quantity import UnitOfMeasure


@dataclass(frozen=True, slots=True)
class CatalogProduct:
    """Commercial product data, independent from its stock at any location."""

    sku: SKU
    name: str
    category_id: int
    selling_price: Toman
    purchase_cost: Toman
    discount: DiscountPercent
    unit: UnitOfMeasure
    barcode: Barcode | None = None
    is_active: bool = True

    def __post_init__(self) -> None:
        if not self.name or not self.name.strip():
            raise ValueError("Product name cannot be empty.")
        if isinstance(self.category_id, bool) or not isinstance(self.category_id, int) or self.category_id <= 0:
            raise ValueError("category_id must be a positive integer.")
        if self.purchase_cost.amount > self.selling_price.amount:
            raise ValueError("Purchase cost cannot exceed selling price.")
        if not isinstance(self.sku, SKU):
            raise TypeError("sku must be an SKU value object.")
        if not isinstance(self.selling_price, Toman) or not isinstance(self.purchase_cost, Toman):
            raise TypeError("Prices must use Toman value objects.")
        if not isinstance(self.discount, DiscountPercent):
            raise TypeError("discount must be a DiscountPercent value object.")
        if not isinstance(self.unit, UnitOfMeasure):
            raise TypeError("unit must be a UnitOfMeasure.")
        if self.barcode is not None and not isinstance(self.barcode, Barcode):
            raise TypeError("barcode must be a Barcode value object or None.")
