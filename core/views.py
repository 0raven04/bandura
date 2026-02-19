from django.shortcuts import render
from rest_framework import viewsets
from .models import BandMember, SocialLink
from .serializers import BandMemberSerializer, SocialLinkSerializer
from music.models import Song
from merch.models import Product

class BandMemberViewSet(viewsets.ModelViewSet):
    queryset = BandMember.objects.all()
    serializer_class = BandMemberSerializer

class SocialLinkViewSet(viewsets.ModelViewSet):
    queryset = SocialLink.objects.all()
    serializer_class = SocialLinkSerializer

def home(request):
    members = BandMember.objects.all()
    social_links = SocialLink.objects.all()
    songs = Song.objects.all() # Get all songs, template can pick the first one
    products = Product.objects.filter(is_available=True)
    
    return render(request, 'core/home.html', {
        'members': members,
        'social_links': social_links,
        'songs': songs,
        'products': products
    })
