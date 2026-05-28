from rest_framework import serializers
from apps.cards.models import Card, Template


class TemplateSerializer(serializers.ModelSerializer):
    class Meta:
        model = Template
        fields = ['id', 'name', 'preview_url', 'config_json']


class CardSerializer(serializers.ModelSerializer):
    class Meta:
        model = Card
        fields = [
            'id', 'recipient_name', 'template', 'status', 'delivery_date',
            'contributor_token', 'view_token', 'gift_pool_enabled', 'created_at',
        ]
        read_only_fields = ['id', 'status', 'contributor_token', 'view_token', 'created_at']

    def create(self, validated_data):
        validated_data['organiser'] = self.context['request'].user
        return super().create(validated_data)


class CardSummarySerializer(serializers.ModelSerializer):
    template = TemplateSerializer(read_only=True)

    class Meta:
        model = Card
        fields = ['id', 'recipient_name', 'template', 'delivery_date', 'status']
