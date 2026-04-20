from django.core.management.base import BaseCommand
from products.models import Products

class Command(BaseCommand):
    def handle(self,*arg,**kwarg):
        Products.objects.all().delete()

        items = [
            { 'name':'Laptop Pro','category':'electronics','price':'9999','stock': 10},
            { 'name':'Gaming Monitor','category':'electronics','price':'9999','stock': 10},
            { 'name':'Wireless Mouse','category':'electronics','price':'9999','stock': 10},
            { 'name':'Mechanical Keyboard','category':'electronics','price':'9999','stock': 10},                        
            { 'name':'GPU','category':'electronics','price':'9999','stock': 10},   
            { 'name':'Office Chair','category':'furniture','price':'9999','stock': 10},   
            { 'name':'Table','category':'furniture','price':'9999','stock': 10},            
            { 'name':'Sofa','category':'furniture','price':'9999','stock': 10}, 
            { 'name':'BookShelf','category':'furniture','price':'9999','stock': 10},   
            { 'name':'Shoes','category':'clothing','price':'9','stock': 10},       
            { 'name':'Jacket','category':'clothing','price':'99','stock': 10},   
            { 'name':'T-shirt','category':'clothing','price':'92','stock': 10},   


        ]
        for item in items:
            Products.objects.create(**item)
        self.stdout.write('Products seeded successfully')    