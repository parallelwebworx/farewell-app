from django.contrib import admin
from .models import Payment


@admin.register(Payment)
class PaymentAdmin(admin.ModelAdmin):
    list_display = ['card', 'plan_type', 'amount_cents', 'status', 'paid_at']
    list_filter = ['status', 'plan_type']
    search_fields = ['card__recipient_name', 'stripe_payment_id']
    readonly_fields = ['id', 'stripe_payment_id', 'paid_at']
