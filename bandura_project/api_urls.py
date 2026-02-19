from django.urls import path, include
from rest_framework.routers import DefaultRouter
from core.views import BandMemberViewSet, SocialLinkViewSet
from music.views import SongViewSet
from merch.views import ProductViewSet

router = DefaultRouter()
router.register(r'members', BandMemberViewSet)
router.register(r'social-links', SocialLinkViewSet)
router.register(r'songs', SongViewSet)
router.register(r'products', ProductViewSet)

urlpatterns = [
    path('', include(router.urls)),
]
