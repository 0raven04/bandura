from django.shortcuts import render
from rest_framework import viewsets
from .models import Song
from .serializers import SongSerializer

class SongViewSet(viewsets.ModelViewSet):
    queryset = Song.objects.all()
    serializer_class = SongSerializer

def index(request):
    songs = Song.objects.prefetch_related('links').all()
    return render(request, 'music/index.html', {'songs': songs})
