from django.test import TestCase
from rest_framework.test import APIClient
from rest_framework import status
from .models import Category, Product, Order, OrderItem

class ShopApiTests(TestCase):
    def setUp(self):
        self.client = APIClient()
        self.category = Category.objects.create(name="لبنیات", description="فرآورده‌های لبنی")
        self.product = Product.objects.create(
            name="شیر پرچرب کاله",
            price=35000,
            description="شیر ۱ لیتر",
            stock=20,
            category=self.category,
            brand="کاله",
            discount=10,
            rating=4.5
        )

    def test_get_categories(self):
        response = self.client.get('/shop/categories/')
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertEqual(len(response.data), 1)
        self.assertEqual(response.data[0]['name'], "لبنیات")

    def test_get_products_filter(self):
        response = self.client.get(f'/shop/products/?category={self.category.id}')
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertEqual(len(response.data), 1)

        search_res = self.client.get('/shop/products/?search=کاله')
        self.assertEqual(search_res.status_code, status.HTTP_200_OK)
        self.assertEqual(len(search_res.data), 1)

    def test_create_order(self):
        order_payload = {
            "customer_name": "علی رضایی",
            "customer_phone": "09123456789",
            "customer_address": "تهران، خیابان ولیعصر",
            "total_price": 35000,
            "items": [
                {
                    "product": self.product.id,
                    "quantity": 1,
                    "price": 35000
                }
            ]
        }
        response = self.client.post('/shop/orders/', order_payload, format='json')
        self.assertEqual(response.status_code, status.HTTP_201_CREATED)
        self.assertEqual(Order.objects.count(), 1)
        self.assertEqual(OrderItem.objects.count(), 1)
