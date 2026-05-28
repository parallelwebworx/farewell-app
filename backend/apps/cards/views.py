from rest_framework import viewsets, status
from rest_framework.decorators import action
from rest_framework.permissions import IsAuthenticated, AllowAny
from rest_framework.response import Response
from apps.cards.models import Card, Template
from .serializers import CardSerializer, CardSummarySerializer, TemplateSerializer

PLAN_OPTIONS = [
    {
        'id': 'basic',
        'name': 'Basic',
        'price_cents': 999,
        'features': ['Up to 10 contributors', 'Basic templates', 'Email delivery'],
    },
    {
        'id': 'premium',
        'name': 'Premium',
        'price_cents': 1999,
        'features': ['Up to 50 contributors', 'Premium templates', 'PDF download', 'Gift pool'],
    },
    {
        'id': 'enterprise',
        'name': 'Enterprise',
        'price_cents': 4999,
        'features': ['Unlimited contributors', 'All templates', 'PDF + print', 'Priority support'],
    },
]


class TemplateListView(viewsets.ReadOnlyModelViewSet):
    queryset = Template.objects.all()
    serializer_class = TemplateSerializer
    permission_classes = [AllowAny]


class CardViewSet(viewsets.ModelViewSet):
    serializer_class = CardSerializer
    permission_classes = [IsAuthenticated]
    http_method_names = ['get', 'post', 'patch', 'head', 'options']

    def get_queryset(self):
        return Card.objects.filter(organiser=self.request.user)

    def create(self, request, *args, **kwargs):
        serializer = self.get_serializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        card = serializer.save()
        return Response(CardSerializer(card).data, status=status.HTTP_201_CREATED)

    @action(detail=True, methods=['get'], url_path='summary')
    def summary(self, request, pk=None):
        card = self.get_object()
        return Response({
            'card': CardSummarySerializer(card).data,
            'plans': PLAN_OPTIONS,
        })

    @action(detail=True, methods=['get'], url_path='dashboard')
    def dashboard(self, request, pk=None):
        card = self.get_object()
        contributions = card.contributions.all().order_by('panel_order', 'created_at')
        approved = contributions.filter(is_approved=True)
        total = contributions.count()
        submitted = approved.count()
        percentage = int((submitted / total * 100)) if total > 0 else 0

        from apps.contributions.serializers import ContributionSerializer
        return Response({
            'card': {
                'id': str(card.id),
                'recipient_name': card.recipient_name,
                'status': card.status,
                'delivery_date': card.delivery_date,
                'contributor_token': card.contributor_token,
                'view_token': card.view_token,
            },
            'progress': {
                'total_contributors': total,
                'submitted': submitted,
                'percentage': percentage,
            },
            'contributions': ContributionSerializer(approved, many=True).data,
        })

    @action(detail=True, methods=['get'], url_path='contributors')
    def contributors(self, request, pk=None):
        card = self.get_object()
        data = [
            {
                'id': str(c.id),
                'contributor_name': c.contributor_name,
                'status': 'submitted',
                'created_at': c.created_at,
            }
            for c in card.contributions.all()
        ]
        return Response(data)

    @action(detail=True, methods=['post'], url_path='invite')
    def invite(self, request, pk=None):
        card = self.get_object()
        emails = request.data.get('emails', [])
        if emails:
            from tasks.notifications import send_invite_email
            send_invite_email.delay(str(card.id), emails)
        return Response({'sent': len(emails)})

    @action(detail=True, methods=['post'], url_path='deliver')
    def deliver(self, request, pk=None):
        card = self.get_object()
        card.status = 'delivered'
        card.save(update_fields=['status'])
        return Response({'status': 'delivered'})
