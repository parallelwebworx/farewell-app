from celery import shared_task
from django.utils import timezone
from datetime import timedelta


@shared_task(name='tasks.delivery.deliver_due_cards')
def deliver_due_cards():
    from apps.cards.models import Card
    from tasks.notifications import send_recipient_notification
    now = timezone.now()
    due_cards = Card.objects.filter(delivery_date__lte=now, status='collecting')
    count = 0
    for card in due_cards:
        card.status = 'delivered'
        card.save(update_fields=['status'])
        send_recipient_notification.delay(str(card.id))
        count += 1
    return f'Delivered {count} cards'


@shared_task(name='tasks.delivery.expire_stale_drafts')
def expire_stale_drafts():
    from apps.cards.models import Card
    from apps.payments.models import Payment
    cutoff = timezone.now() - timedelta(days=30)
    stale = Card.objects.filter(status='draft', created_at__lt=cutoff)
    stale_ids = [
        c.id for c in stale
        if not Payment.objects.filter(card=c, status='succeeded').exists()
    ]
    updated = Card.objects.filter(id__in=stale_ids).update(status='expired')
    return f'Expired {updated} stale draft cards'
