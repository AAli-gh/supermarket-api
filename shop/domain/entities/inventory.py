from dataclasses import dataclass

from shop.domain.value_objects.quantity import Quantity


@dataclass(frozen=True, slots=True)
class InventoryBalance:
    """On-hand and reserved stock for one product at one physical location."""

    product_id: int
    location_code: str
    on_hand: Quantity
    reserved: Quantity

    def __post_init__(self) -> None:
        if isinstance(self.product_id, bool) or not isinstance(self.product_id, int) or self.product_id <= 0:
            raise ValueError("product_id must be a positive integer.")
        if not self.location_code or not self.location_code.strip():
            raise ValueError("location_code cannot be empty.")
        self.on_hand._assert_same_unit(self.reserved)
        if self.reserved.amount > self.on_hand.amount:
            raise ValueError("Reserved stock cannot exceed on-hand stock.")

    @property
    def available(self) -> Quantity:
        return self.on_hand - self.reserved

    def receive(self, quantity: Quantity) -> "InventoryBalance":
        self.on_hand._assert_same_unit(quantity)
        return InventoryBalance(self.product_id, self.location_code, self.on_hand + quantity, self.reserved)

    def reserve(self, quantity: Quantity) -> "InventoryBalance":
        self.available._assert_same_unit(quantity)
        if quantity.amount > self.available.amount:
            raise ValueError("Insufficient available stock.")
        return InventoryBalance(self.product_id, self.location_code, self.on_hand, self.reserved + quantity)

    def release(self, quantity: Quantity) -> "InventoryBalance":
        self.reserved._assert_same_unit(quantity)
        return InventoryBalance(self.product_id, self.location_code, self.on_hand, self.reserved - quantity)

    def fulfill(self, quantity: Quantity) -> "InventoryBalance":
        self.reserved._assert_same_unit(quantity)
        return InventoryBalance(self.product_id, self.location_code, self.on_hand - quantity, self.reserved - quantity)

    def adjust(self, new_on_hand: Quantity) -> "InventoryBalance":
        self.on_hand._assert_same_unit(new_on_hand)
        if new_on_hand.amount < self.reserved.amount:
            raise ValueError("Physical stock cannot be lower than reserved stock.")
        return InventoryBalance(self.product_id, self.location_code, new_on_hand, self.reserved)
