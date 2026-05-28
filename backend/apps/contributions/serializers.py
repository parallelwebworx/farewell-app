from rest_framework import serializers
from apps.contributions.models import Contribution


class ContributionSerializer(serializers.ModelSerializer):
    class Meta:
        model = Contribution
        fields = [
            'id', 'contributor_name', 'message', 'media_url', 'media_type',
            'emoji_reactions', 'panel_order', 'is_approved', 'created_at',
        ]
        read_only_fields = ['id', 'created_at']
