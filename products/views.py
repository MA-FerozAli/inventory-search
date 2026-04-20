from rest_framework.views import APIView
from rest_framework.response import Response
from .models import Products
from .serializers import ProductSerializer
# Create your views here.

class ProductsListView(APIView):
    def get(self,request):

        search= request.query_params.get('search','')
        category = request.query_params.get('category','')

        queryset=Products.objects.all()
        if search:
            queryset=queryset.filter(name__icontains=search)
        if category :
            queryset = queryset.filter(category=category)
        queryset=queryset.order_by('name')
        serializer =ProductSerializer(queryset,many=True)
        return Response ({
            'count':queryset.count(),
            'results':serializer.data
        })    
