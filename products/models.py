from django.db import models

# Create your models here.
class Products(models.Model):
    CATEGORY_CHOICES=[
        ('electronics','Electronics'),
        ('furniture','Furniture'),
        ('clothing','Clothing'),
    ]
    name = models.CharField(max_length=255)
    category =models.CharField(max_length=50,choices=CATEGORY_CHOICES)
    price = models.DecimalField(max_digits=10,decimal_places=2)
    stock =models.IntegerField(default=0)
    created_at =models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return self.name
