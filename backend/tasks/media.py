from celery import shared_task


@shared_task(name='tasks.media.generate_card_pdf')
def generate_card_pdf(view_token):
    return f'PDF generation stub for view token: {view_token}'
