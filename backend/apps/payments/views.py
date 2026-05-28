import json
from django.conf import settings
from django.utils import timezone
from django.views.decorators.csrf import csrf_exempt
from django.utils.decorators import method_decorator
from rest_framework import status
from rest_framework.permissions import IsAuthenticated, AllowAny
from rest_framework.response import Response
from rest_framework.views import APIView
from apps.cards.models import Card
from apps.payments.models import Payment

PLAN_PRICES = {
    'basic': 999,
    'premium': 1999,
    'enterprise': 4999,
}


class PaymentIntentView(APIView):
    permission_classes = [IsAuthenticated]

    def post(self, request):
        card_id = request.data.get('card_id')
        plan_type = request.data.get('plan_type', 'basic')

        try:
            card = Card.objects.get(id=card_id, organiser=request.user)
        except Card.DoesNotExist:
            return Response({'error': 'Card not found'}, status=status.HTTP_404_NOT_FOUND)

        amount_cents = PLAN_PRICES.get(plan_type, 999)
        stripe_key = settings.STRIPE_SECRET_KEY

        if stripe_key and stripe_key.startswith('sk_') and not stripe_key.endswith('placeholder'):
            import stripe
            stripe.api_key = stripe_key
            intent = stripe.PaymentIntent.create(
                amount=amount_cents,
                currency='usd',
                metadata={'card_id': str(card.id), 'plan_type': plan_type},
            )
            client_secret = intent.client_secret
            stripe_id = intent.id
        else:
            client_secret = f'pi_test_stub_{str(card.id)[:8]}_secret_stub'
            stripe_id = f'pi_test_stub_{str(card.id)[:8]}'

        Payment.objects.update_or_create(
            card=card,
            defaults={
                'stripe_payment_id': stripe_id,
                'plan_type': plan_type,
                'amount_cents': amount_cents,
                'status': 'pending',
            },
        )
        return Response({'client_secret': client_secret})


@method_decorator(csrf_exempt, name='dispatch')
class StripeWebhookView(APIView):
    permission_classes = [AllowAny]

    def post(self, request):
        payload = request.body
        sig_header = request.META.get('HTTP_STRIPE_SIGNATURE', '')
        webhook_secret = settings.STRIPE_WEBHOOK_SECRET

        if webhook_secret and webhook_secret.startswith('whsec_') and not webhook_secret.endswith('placeholder'):
            import stripe
            try:
                event = stripe.Webhook.construct_event(payload, sig_header, webhook_secret)
            except (ValueError, stripe.error.SignatureVerificationError):
                return Response({'error': 'Invalid signature'}, status=status.HTTP_400_BAD_REQUEST)
        else:
            try:
                event = json.loads(payload)
            except (json.JSONDecodeError, Exception):
                return Response({'error': 'Invalid payload'}, status=status.HTTP_400_BAD_REQUEST)

        if event.get('type') == 'payment_intent.succeeded':
            payment_intent = event.get('data', {}).get('object', {})
            stripe_id = payment_intent.get('id', '')
            try:
                payment = Payment.objects.get(stripe_payment_id=stripe_id)
                payment.status = 'succeeded'
                payment.paid_at = timezone.now()
                payment.save(update_fields=['status', 'paid_at'])
                payment.card.status = 'collecting'
                payment.card.save(update_fields=['status'])
            except Payment.DoesNotExist:
                pass

        return Response({'status': 'received'})
