from rest_framework import serializers
from .models import Products

class ProductSerializer(serializers.ModelSerializer):
    category_label =serializers.CharField(
        source='get_category_display',read_only=True
    )
    class Meta:
        model = Products
        fields =[
            'id','name','category','category_label','price','stock'
        ]