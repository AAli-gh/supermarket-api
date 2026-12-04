from django.test import SimpleTestCase

from shop.application.use_cases.pricing import calculate_product_price
from shop.domain.services.pricing import discounted_price
from shop.domain.value_objects.discount import DiscountPercent
from shop.domain.value_objects.money import Toman


class TomanTests(SimpleTestCase):
    def test_accepts_non_negative_integer(self):
        self.assertEqual(int(Toman(125_000)), 125_000)

    def test_rejects_negative_amount(self):
        with self.assertRaises(ValueError):
            Toman(-1)

    def test_rejects_float_and_boolean_amounts(self):
        for value in (12.5, True):
            with self.subTest(value=value), self.assertRaises(TypeError):
                Toman(value)


class DiscountPercentTests(SimpleTestCase):
    def test_rejects_out_of_range_values(self):
        for value in (-1, 101):
            with self.subTest(value=value), self.assertRaises(ValueError):
                DiscountPercent(value)

    def test_rejects_non_integer_values(self):
        with self.assertRaises(TypeError):
            DiscountPercent(10.5)


class ProductPricingTests(SimpleTestCase):
    def test_zero_discount_keeps_original_price(self):
        self.assertEqual(calculate_product_price(125_000, 0), 125_000)

    def test_percentage_discount(self):
        self.assertEqual(calculate_product_price(100_000, 15), 85_000)

    def test_full_discount_returns_zero(self):
        self.assertEqual(calculate_product_price(100_000, 100), 0)

    def test_fractional_toman_rounds_half_up(self):
        self.assertEqual(discounted_price(Toman(101), DiscountPercent(50)), Toman(51))

    def test_application_use_case_rejects_invalid_discount(self):
        with self.assertRaises(ValueError):
            calculate_product_price(100_000, 150)
