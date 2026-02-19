from rest_framework import serializers
from .models import BandMember, SocialLink

class BandMemberSerializer(serializers.ModelSerializer):
    class Meta:
        model = BandMember
        fields = ['id', 'name', 'role', 'bio', 'image', 'instagram', 'youtube']

class SocialLinkSerializer(serializers.ModelSerializer):
    class Meta:
        model = SocialLink
        fields = ['id', 'platform', 'url', 'icon_class']
