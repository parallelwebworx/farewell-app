from rest_framework import serializers
from apps.payments.models import Payment


class PaymentSerializer(serializers.ModelSerializer):
    class Meta:
        model = Payment
        fields = ['id', 'card', 'plan_type', 'amount_cents', 'status', 'paid_at']
        read_only_fields = ['id', 'paid_at']
