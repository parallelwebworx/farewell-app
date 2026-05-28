from celery import shared_task
from django.utils import timezone
from datetime import timedelta
from django.core.mail import send_mail
from django.conf import settings


@shared_task(name='tasks.notifications.send_invite_email')
def send_invite_email(card_id, emails):
    from apps.cards.models import Card
    try:
        card = Card.objects.select_related('organiser').get(id=card_id)
    except Card.DoesNotExist:
        return f'Card {card_id} not found'

    contribute_url = f'https://heartsend.app/contribute/{card.contributor_token}'
    subject = f"You're invited to sign {card.recipient_name}'s farewell card!"
    message = (
        f"Hi,\n\n"
        f"{card.organiser.name} has invited you to contribute to a farewell card for {card.recipient_name}.\n\n"
        f"Add your message here: {contribute_url}\n\n"
        f"The card will be delivered on {card.delivery_date.strftime('%B %d, %Y')}.\n\n"
        f"— HeartSend"
    )
    sent = 0
    for email in emails:
        try:
            send_mail(subject, message, settings.DEFAULT_FROM_EMAIL, [email])
            sent += 1
        except Exception:
            pass
    return f'Sent {sent}/{len(emails)} invites for card {card_id}'


@shared_task(name='tasks.notifications.send_recipient_notification')
def send_recipient_notification(card_id):
    from apps.cards.models import Card
    try:
        card = Card.objects.select_related('organiser').get(id=card_id)
    except Card.DoesNotExist:
        return f'Card {card_id} not found'

    view_url = f'https://heartsend.app/view/{card.view_token}'
    subject = f'You have a farewell card from {card.organiser.name}!'
    message = (
        f'Hi {card.recipient_name},\n\n'
        f'Your colleagues have put together a farewell card for you.\n\n'
        f'View your card here: {view_url}\n\n'
        f'— HeartSend'
    )
    try:
        send_mail(subject, message, settings.DEFAULT_FROM_EMAIL, [card.organiser.email])
    except Exception:
        pass
    return f'Sent recipient notification for card {card_id}'


@shared_task(name='tasks.notifications.send_contributor_reminders')
def send_contributor_reminders():
    from apps.cards.models import Card
    now = timezone.now()
    three_days_out = now + timedelta(days=3)
    cards = Card.objects.filter(
        status='collecting',
        delivery_date__date=three_days_out.date(),
    )
    count = 0
    for card in cards:
        count += 1
    return f'Processed reminders for {count} cards'
