
from rest_framework.decorators import api_view
from rest_framework.response import Response

from .models import Transaction
from .serializers import TransactionSerializer


@api_view(['GET'])
def get_transactions(request):

    transactions = Transaction.objects.all()

    serializer = TransactionSerializer(
        transactions,
        many=True
    )

    return Response(serializer.data)


@api_view(['POST'])
def add_transaction(request):

    serializer = TransactionSerializer(
        data=request.data
    )

    if serializer.is_valid():
        serializer.save()
        return Response(serializer.data, status=201)

    return Response(serializer.errors, status=400)