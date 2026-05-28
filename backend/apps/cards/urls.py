from django.urls import path, include
from rest_framework.routers import DefaultRouter
from .views import CardViewSet, TemplateListView

router = DefaultRouter()
router.register(r'templates', TemplateListView, basename='template')
router.register(r'cards', CardViewSet, basename='card')

urlpatterns = [
    path('', include(router.urls)),
]
