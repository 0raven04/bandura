from django.contrib import admin
from .models import Song, PlatformLink

class PlatformLinkInline(admin.TabularInline):
    model = PlatformLink
    extra = 1

@admin.register(Song)
class SongAdmin(admin.ModelAdmin):
    inlines = [PlatformLinkInline]
