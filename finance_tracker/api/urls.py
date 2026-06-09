from django.urls import path
from . import views

urlpatterns = [

    path(
        'transactions/',
        views.get_transactions
    ),

    path(
        'add/',
        views.add_transaction
    ),

]