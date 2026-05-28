from django.urls import path
from .views import PaymentIntentView, StripeWebhookView

urlpatterns = [
    path('payments/intent/', PaymentIntentView.as_view(), name='payment-intent'),
    path('payments/webhook/', StripeWebhookView.as_view(), name='stripe-webhook'),
]
