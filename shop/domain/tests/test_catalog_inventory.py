from decimal import Decimal
from django.test import SimpleTestCase

from shop.domain.entities.catalog import CatalogProduct
from shop.domain.entities.inventory import InventoryBalance
from shop.domain.value_objects.discount import DiscountPercent
from shop.domain.value_objects.money import Toman
from shop.domain.value_objects.product_identifiers import Barcode, SKU
from shop.domain.value_objects.quantity import Quantity, UnitOfMeasure


class ProductIdentifierTests(SimpleTestCase):
    def test_sku_is_normalized(self):
        self.assertEqual(SKU(" milk-01 ").value, "MILK-01")

    def test_barcode_preserves_leading_zeroes(self):
        self.assertEqual(Barcode("0123456789012").value, "0123456789012")

    def test_invalid_barcode_is_rejected(self):
        with self.assertRaises(ValueError):
            Barcode("12345")


class CatalogProductTests(SimpleTestCase):
    def test_catalog_product_keeps_commercial_data_separate_from_stock(self):
        product = CatalogProduct(
            sku=SKU("MILK-01"),
            name="شیر کم‌چرب",
            category_id=1,
            selling_price=Toman(45_000),
            purchase_cost=Toman(38_000),
            discount=DiscountPercent(10),
            unit=UnitOfMeasure.PIECE,
            barcode=Barcode("0123456789012"),
        )
        self.assertEqual(product.selling_price.amount, 45_000)
        self.assertEqual(product.unit, UnitOfMeasure.PIECE)

    def test_catalog_allows_a_loss_leader_price(self):
        product = CatalogProduct(SKU("A-1"), "کالا", 1, Toman(10), Toman(11),
                                 DiscountPercent(0), UnitOfMeasure.PIECE)
        self.assertEqual(product.purchase_cost.amount, 11)

    def test_invalid_price_type_is_rejected(self):
        with self.assertRaises(TypeError):
            CatalogProduct(SKU("A-1"), "کالا", 1, 10, Toman(5),
                           DiscountPercent(0), UnitOfMeasure.PIECE)


class QuantityTests(SimpleTestCase):
    def test_decimal_quantity_supports_weighted_goods(self):
        self.assertEqual(Quantity(Decimal("1.250"), UnitOfMeasure.KILOGRAM).amount, Decimal("1.250"))

    def test_mixing_units_is_rejected(self):
        with self.assertRaises(ValueError):
            Quantity(1, UnitOfMeasure.KILOGRAM) + Quantity(500, UnitOfMeasure.GRAM)

    def test_more_than_three_decimal_places_is_rejected(self):
        with self.assertRaises(ValueError):
            Quantity(Decimal("0.0001"), UnitOfMeasure.KILOGRAM)


class InventoryBalanceTests(SimpleTestCase):
    def setUp(self):
        self.stock = InventoryBalance(
            product_id=7,
            location_code="MAIN-STORE",
            on_hand=Quantity(10, UnitOfMeasure.PIECE),
            reserved=Quantity(2, UnitOfMeasure.PIECE),
        )

    def test_available_stock_excludes_reservations(self):
        self.assertEqual(self.stock.available.amount, Decimal("8"))

    def test_reserve_reduces_available_stock(self):
        updated = self.stock.reserve(Quantity(3, UnitOfMeasure.PIECE))
        self.assertEqual(updated.reserved.amount, Decimal("5"))
        self.assertEqual(updated.available.amount, Decimal("5"))
        self.assertEqual(self.stock.reserved.amount, Decimal("2"))

    def test_cannot_reserve_more_than_available(self):
        with self.assertRaises(ValueError):
            self.stock.reserve(Quantity(9, UnitOfMeasure.PIECE))

    def test_fulfill_decreases_on_hand_and_reserved(self):
        updated = self.stock.fulfill(Quantity(1, UnitOfMeasure.PIECE))
        self.assertEqual(updated.on_hand.amount, Decimal("9"))
        self.assertEqual(updated.reserved.amount, Decimal("1"))

    def test_receive_adds_stock(self):
        updated = self.stock.receive(Quantity(5, UnitOfMeasure.PIECE))
        self.assertEqual(updated.on_hand.amount, Decimal("15"))

    def test_adjustment_cannot_consume_reserved_stock(self):
        with self.assertRaises(ValueError):
            self.stock.adjust(Quantity(1, UnitOfMeasure.PIECE))
