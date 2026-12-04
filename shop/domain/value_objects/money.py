from dataclasses import dataclass


@dataclass(frozen=True, slots=True)
class Toman:
    """A non-negative amount of money expressed as whole Iranian tomans."""

    amount: int

    def __post_init__(self) -> None:
        if isinstance(self.amount, bool) or not isinstance(self.amount, int):
            raise TypeError("Toman amount must be an integer.")
        if self.amount < 0:
            raise ValueError("Toman amount cannot be negative.")

    def __int__(self) -> int:
        return self.amount
