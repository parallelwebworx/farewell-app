import uuid
from django.db import models


class Contribution(models.Model):
    MEDIA_TYPE_CHOICES = [
        ('photo', 'Photo'),
        ('gif', 'GIF'),
        ('none', 'None'),
    ]

    id = models.UUIDField(primary_key=True, default=uuid.uuid4, editable=False)
    card = models.ForeignKey(
        'cards.Card',
        on_delete=models.CASCADE,
        related_name='contributions',
    )
    contributor_name = models.CharField(max_length=100)
    message = models.TextField(blank=True)
    media_url = models.URLField(blank=True)
    media_type = models.CharField(max_length=10, choices=MEDIA_TYPE_CHOICES, default='none')
    emoji_reactions = models.JSONField(default=dict)
    panel_order = models.PositiveIntegerField(default=0)
    is_approved = models.BooleanField(default=True)
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ['panel_order', 'created_at']
        indexes = [
            models.Index(fields=['card']),
            models.Index(fields=['card', 'is_approved']),
        ]

    def __str__(self):
        return f"{self.contributor_name} on {self.card}"
