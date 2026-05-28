import secrets
import uuid
from django.db import models
from django.conf import settings


class Template(models.Model):
    id = models.CharField(max_length=50, primary_key=True)
    name = models.CharField(max_length=100)
    preview_url = models.URLField()
    config_json = models.JSONField(default=dict)

    class Meta:
        ordering = ['name']

    def __str__(self):
        return self.name


class Card(models.Model):
    STATUS_CHOICES = [
        ('draft', 'Draft'),
        ('collecting', 'Collecting'),
        ('delivered', 'Delivered'),
        ('expired', 'Expired'),
    ]

    id = models.UUIDField(primary_key=True, default=uuid.uuid4, editable=False)
    organiser = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.CASCADE,
        related_name='cards',
    )
    recipient_name = models.CharField(max_length=100)
    template = models.ForeignKey(Template, on_delete=models.PROTECT, related_name='cards')
    status = models.CharField(max_length=20, choices=STATUS_CHOICES, default='draft')
    delivery_date = models.DateTimeField()
    contributor_token = models.CharField(max_length=128, unique=True, blank=True)
    view_token = models.CharField(max_length=128, unique=True, blank=True)
    gift_pool_enabled = models.BooleanField(default=False)
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ['-created_at']
        indexes = [
            models.Index(fields=['organiser']),
            models.Index(fields=['contributor_token']),
            models.Index(fields=['view_token']),
            models.Index(fields=['status', 'delivery_date']),
        ]

    def save(self, *args, **kwargs):
        if not self.contributor_token:
            self.contributor_token = secrets.token_urlsafe(24)
        if not self.view_token:
            self.view_token = secrets.token_urlsafe(24)
        super().save(*args, **kwargs)

    def __str__(self):
        return f"Card for {self.recipient_name}"
