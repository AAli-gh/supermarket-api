from dataclasses import dataclass


@dataclass(frozen=True, slots=True)
class DiscountPercent:
    """A percentage discount in the inclusive range 0..100."""

    value: int

    def __post_init__(self) -> None:
        if isinstance(self.value, bool) or not isinstance(self.value, int):
            raise TypeError("Discount percentage must be an integer.")
        if not 0 <= self.value <= 100:
            raise ValueError("Discount percentage must be between 0 and 100.")
