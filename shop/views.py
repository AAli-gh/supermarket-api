from rest_framework.viewsets import GenericViewSet
from rest_framework.mixins import ListModelMixin, CreateModelMixin
from rest_framework.response import Response
from rest_framework import status
from .models import Product
from .serializers import ProductSerializer

class ProductViewSet(ListModelMixin, CreateModelMixin, GenericViewSet):

    queryset = Product.objects.all()
    serializer_class = ProductSerializer
