import os
from celery import Celery
from celery.schedules import crontab

os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'config.settings.local')

app = Celery('heartsend')
app.config_from_object('django.conf:settings', namespace='CELERY')
app.autodiscover_tasks(['tasks'])

app.conf.beat_schedule = {
    'deliver-due-cards-hourly': {
        'task': 'tasks.delivery.deliver_due_cards',
        'schedule': crontab(minute=0),
    },
    'send-contributor-reminders-daily': {
        'task': 'tasks.notifications.send_contributor_reminders',
        'schedule': crontab(hour=9, minute=0),
    },
    'expire-stale-drafts-nightly': {
        'task': 'tasks.delivery.expire_stale_drafts',
        'schedule': crontab(hour=2, minute=0),
    },
}
