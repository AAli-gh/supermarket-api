from dataclasses import dataclass
from decimal import Decimal
from enum import Enum


class UnitOfMeasure(str, Enum):
    PIECE = "piece"
    KILOGRAM = "kg"
    GRAM = "g"
    LITER = "l"
    MILLILITER = "ml"
    PACK = "pack"


@dataclass(frozen=True, slots=True)
class Quantity:
    """A non-negative stock quantity with up to three decimal places."""

    amount: Decimal
    unit: UnitOfMeasure

    def __post_init__(self) -> None:
        if isinstance(self.amount, bool) or not isinstance(self.amount, (int, Decimal)):
            raise TypeError("Quantity amount must be an integer or Decimal.")
        normalized = Decimal(self.amount)
        if not normalized.is_finite():
            raise ValueError("Quantity amount must be finite.")
        if normalized < 0:
            raise ValueError("Quantity cannot be negative.")
        if normalized.as_tuple().exponent < -3:
            raise ValueError("Quantity supports at most three decimal places.")
        if not isinstance(self.unit, UnitOfMeasure):
            raise TypeError("unit must be a UnitOfMeasure.")
        object.__setattr__(self, "amount", normalized)

    def _assert_same_unit(self, other: "Quantity") -> None:
        if self.unit != other.unit:
            raise ValueError("Cannot combine quantities with different units.")

    def __add__(self, other: "Quantity") -> "Quantity":
        self._assert_same_unit(other)
        return Quantity(self.amount + other.amount, self.unit)

    def __sub__(self, other: "Quantity") -> "Quantity":
        self._assert_same_unit(other)
        result = self.amount - other.amount
        if result < 0:
            raise ValueError("Quantity result cannot be negative.")
        return Quantity(result, self.unit)

    def is_zero(self) -> bool:
        return self.amount == 0
