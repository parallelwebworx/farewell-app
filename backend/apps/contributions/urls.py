from django.urls import path, include
from rest_framework.routers import DefaultRouter
from .views import (
    ContributeView,
    ContributionViewSet,
    CardViewerView,
    CardPDFView,
    ContributeMessageView,
    ContributeMediaView,
    ContributePreviewView,
)

router = DefaultRouter()
router.register(r'contributions', ContributionViewSet, basename='contribution')

urlpatterns = [
    path('', include(router.urls)),
    path('contribute/<str:token>/', ContributeView.as_view(), name='contribute-detail'),
    path('contribute/<str:token>/message/', ContributeMessageView.as_view(), name='contribute-message'),
    path('contribute/<str:token>/media/', ContributeMediaView.as_view(), name='contribute-media'),
    path('contribute/<str:token>/preview/', ContributePreviewView.as_view(), name='contribute-preview'),
    path('view/<str:view_token>/', CardViewerView.as_view(), name='card-viewer'),
    path('view/<str:view_token>/pdf/', CardPDFView.as_view(), name='card-pdf'),
]
