from django.utils import timezone
from rest_framework import status, viewsets
from rest_framework.decorators import action
from rest_framework.permissions import AllowAny, IsAuthenticated
from rest_framework.response import Response
from rest_framework.views import APIView
from apps.cards.models import Card
from apps.contributions.models import Contribution
from .serializers import ContributionSerializer


class ContributeView(APIView):
    permission_classes = [AllowAny]

    def _get_card(self, token):
        try:
            return Card.objects.select_related('organiser', 'template').get(contributor_token=token)
        except Card.DoesNotExist:
            return None

    def get(self, request, token):
        card = self._get_card(token)
        if not card:
            return Response({'error': 'Invalid or expired token'}, status=status.HTTP_404_NOT_FOUND)
        if card.status not in ('collecting', 'draft'):
            return Response({'error': 'Card is no longer collecting contributions'}, status=status.HTTP_410_GONE)

        days_remaining = max(0, (card.delivery_date - timezone.now()).days)
        return Response({
            'card_id': str(card.id),
            'recipient_name': card.recipient_name,
            'organiser_name': card.organiser.name,
            'template': {
                'id': card.template.id,
                'name': card.template.name,
                'config_json': card.template.config_json,
            },
            'delivery_date': card.delivery_date,
            'days_remaining': days_remaining,
        })

    def post(self, request, token, action_type=None):
        if action_type == 'message':
            return self._post_message(request, token)
        if action_type == 'media':
            return self._post_media(request, token)
        return Response({'error': 'Unknown action'}, status=status.HTTP_400_BAD_REQUEST)

    def _post_message(self, request, token):
        card = self._get_card(token)
        if not card:
            return Response({'error': 'Invalid or expired token'}, status=status.HTTP_404_NOT_FOUND)

        panel_order = card.contributions.count() + 1
        contribution = Contribution.objects.create(
            card=card,
            contributor_name=request.data.get('contributor_name', 'Anonymous'),
            message=request.data.get('message', ''),
            emoji_reactions=request.data.get('emoji_reactions', {}),
            panel_order=panel_order,
        )

        self._broadcast_preview(card)
        return Response(ContributionSerializer(contribution).data, status=status.HTTP_201_CREATED)

    def _post_media(self, request, token):
        card = self._get_card(token)
        if not card:
            return Response({'error': 'Invalid or expired token'}, status=status.HTTP_404_NOT_FOUND)

        file = request.FILES.get('file')
        media_type = request.data.get('media_type', 'photo')

        if not file:
            return Response({'error': 'No file provided'}, status=status.HTTP_400_BAD_REQUEST)
        if file.size > 10 * 1024 * 1024:
            return Response({'error': 'File too large (10MB max)'}, status=status.HTTP_400_BAD_REQUEST)

        allowed = ['image/jpeg', 'image/png', 'image/gif', 'image/webp']
        if file.content_type not in allowed:
            return Response({'error': 'Invalid file type. Only JPEG, PNG, GIF, and WebP allowed.'}, status=status.HTTP_400_BAD_REQUEST)

        from django.core.files.storage import default_storage
        path = default_storage.save(f'contributions/{file.name}', file)
        media_url = request.build_absolute_uri(f'/media/{path}')
        return Response({'media_url': media_url, 'media_type': media_type}, status=status.HTTP_201_CREATED)

    def get_preview(self, request, token):
        card = self._get_card(token)
        if not card:
            return Response({'error': 'Invalid or expired token'}, status=status.HTTP_404_NOT_FOUND)

        contributions = card.contributions.filter(is_approved=True).order_by('panel_order', 'created_at')
        return Response({
            'card_id': str(card.id),
            'recipient_name': card.recipient_name,
            'template': {
                'id': card.template.id,
                'name': card.template.name,
                'config_json': card.template.config_json,
            },
            'contributions': ContributionSerializer(contributions, many=True).data,
        })

    def _broadcast_preview(self, card):
        from channels.layers import get_channel_layer
        from asgiref.sync import async_to_sync
        try:
            channel_layer = get_channel_layer()
            contributions_data = list(
                ContributionSerializer(
                    card.contributions.filter(is_approved=True), many=True
                ).data
            )
            async_to_sync(channel_layer.group_send)(
                f'card_{card.id}',
                {
                    'type': 'preview_update',
                    'card_id': str(card.id),
                    'contributions': contributions_data,
                }
            )
        except Exception:
            pass


class ContributionViewSet(viewsets.GenericViewSet):
    serializer_class = ContributionSerializer
    permission_classes = [IsAuthenticated]

    def get_queryset(self):
        return Contribution.objects.filter(card__organiser=self.request.user)

    @action(detail=True, methods=['patch'], url_path='approve')
    def approve(self, request, pk=None):
        contribution = self.get_object()
        contribution.is_approved = request.data.get('is_approved', True)
        contribution.save(update_fields=['is_approved'])
        return Response(ContributionSerializer(contribution).data)


class CardViewerView(APIView):
    permission_classes = [AllowAny]

    def get(self, request, view_token):
        try:
            card = Card.objects.select_related('template').get(view_token=view_token)
        except Card.DoesNotExist:
            return Response({'error': 'Card not found'}, status=status.HTTP_404_NOT_FOUND)

        if card.status != 'delivered':
            return Response({'error': 'Card not yet delivered'}, status=status.HTTP_403_FORBIDDEN)

        contributions = card.contributions.filter(is_approved=True).order_by('panel_order', 'created_at')
        return Response({
            'card': {
                'id': str(card.id),
                'recipient_name': card.recipient_name,
                'template': {
                    'id': card.template.id,
                    'name': card.template.name,
                    'config_json': card.template.config_json,
                },
                'delivery_date': card.delivery_date,
            },
            'contributions': ContributionSerializer(contributions, many=True).data,
            'total_contributors': card.contributions.count(),
        })


class CardPDFView(APIView):
    permission_classes = [AllowAny]

    def get(self, request, view_token):
        from django.http import HttpResponse
        content = b'%PDF-1.4\n% HeartSend PDF stub\n'
        response = HttpResponse(content, content_type='application/pdf')
        response['Content-Disposition'] = 'attachment; filename="heartsend-card.pdf"'
        return response


class ContributeMessageView(APIView):
    permission_classes = [AllowAny]

    def post(self, request, token):
        return ContributeView()._post_message(request, token)


class ContributeMediaView(APIView):
    permission_classes = [AllowAny]

    def post(self, request, token):
        return ContributeView()._post_media(request, token)


class ContributePreviewView(APIView):
    permission_classes = [AllowAny]

    def get(self, request, token):
        return ContributeView().get_preview(request, token)
