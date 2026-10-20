from rest_framework import viewsets
from .models import Category, Product, Order
from .serializers import CategorySerializer, ProductSerializer, OrderSerializer


class CategoryViewSet(viewsets.ModelViewSet):
    queryset = Category.objects.all()
    serializer_class = CategorySerializer


class ProductViewSet(viewsets.ModelViewSet):
    serializer_class = ProductSerializer

    def get_queryset(self):
        queryset = Product.objects.all().order_by('-id')
        category_id = self.request.query_params.get('category', None)
        search = self.request.query_params.get('search', None)
        is_available = self.request.query_params.get('is_available', None)

        if category_id:
            queryset = queryset.filter(category_id=category_id)
        if search:
            queryset = queryset.filter(name__icontains=search)
        if is_available is not None:
            if is_available.lower() in ['true', '1']:
                queryset = queryset.filter(is_available=True)
            elif is_available.lower() in ['false', '0']:
                queryset = queryset.filter(is_available=False)
        return queryset


class OrderViewSet(viewsets.ModelViewSet):
    queryset = Order.objects.all().order_by('-created_at')
    serializer_class = OrderSerializer
