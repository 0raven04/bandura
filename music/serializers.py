from rest_framework import serializers
from .models import Song, PlatformLink

class PlatformLinkSerializer(serializers.ModelSerializer):
    class Meta:
        model = PlatformLink
        fields = ['id', 'platform_name', 'url', 'icon_class']

class SongSerializer(serializers.ModelSerializer):
    links = PlatformLinkSerializer(many=True, read_only=True)
    
    class Meta:
        model = Song
        fields = ['id', 'title', 'release_date', 'cover_image', 'audio_file', 'links']
