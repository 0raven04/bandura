from django.shortcuts import render
from rest_framework import viewsets
from .models import Product
from .serializers import ProductSerializer

class ProductViewSet(viewsets.ModelViewSet):
    queryset = Product.objects.filter(is_available=True)
    serializer_class = ProductSerializer

def index(request):
    products = Product.objects.filter(is_available=True)
    return render(request, 'merch/index.html', {'products': products})
