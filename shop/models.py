from django.db import models



class Category(models.Model):
    name = models.CharField(max_length=50)
    description = models.TextField(blank=True)
    def __str__(self):
        return self.name

class Product(models.Model):
    name = models.CharField(max_length=255)
    price = models.PositiveIntegerField()
    description = models.TextField()
    stock = models.IntegerField(default=0)
    category = models.ForeignKey('Category', on_delete=models.CASCADE)
    produced_time = models.DateTimeField()
    added_at = models.DateTimeField(auto_now_add=True)
    expired_at = models.DateTimeField(null=True, blank=True)
    brand = models.CharField(max_length=100, blank=True)
    is_available = models.BooleanField(default=True)
    rating = models.DecimalField(max_digits=3, decimal_places=2, default=0.0)
    views = models.IntegerField(default=0)
    max_purchase_limit = models.IntegerField(null=True, blank=True)
    discount = models.PositiveIntegerField(default=0)
    supplier = models.CharField(max_length=100, blank=True)
    # image = models.ImageField(upload_to='product_images/', blank=True, null=True)
    def __str__(self):
        return self.name
    
   
    
    
    
    
    
    
    
    
    
    
    
    
    
     