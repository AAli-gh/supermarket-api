from dataclasses import dataclass
import re


@dataclass(frozen=True, slots=True)
class SKU:
    """Internal, human-readable stock keeping unit."""

    value: str

    def __post_init__(self) -> None:
        normalized = self.value.strip().upper() if isinstance(self.value, str) else ""
        if not normalized or not re.fullmatch(r"[A-Z0-9][A-Z0-9._-]{1,39}", normalized):
            raise ValueError("SKU must be 2-40 characters using letters, digits, dot, underscore or hyphen.")
        object.__setattr__(self, "value", normalized)


@dataclass(frozen=True, slots=True)
class Barcode:
    """GTIN-style barcode represented as text to preserve leading zeroes."""

    value: str

    def __post_init__(self) -> None:
        if not isinstance(self.value, str) or not self.value.isdigit() or len(self.value) not in (8, 12, 13, 14):
            raise ValueError("Barcode must contain 8, 12, 13 or 14 digits.")
