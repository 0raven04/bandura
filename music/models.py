from django.db import models

class Song(models.Model):
    title = models.CharField(max_length=200)
    release_date = models.DateField(blank=True, null=True)
    cover_image = models.ImageField(upload_to='music/covers/', blank=True, null=True)
    audio_file = models.FileField(upload_to='music/audio/', blank=True, null=True)
    
    def __str__(self):
        return self.title

class PlatformLink(models.Model):
    song = models.ForeignKey(Song, related_name='links', on_delete=models.CASCADE)
    platform_name = models.CharField(max_length=100)
    url = models.URLField()
    icon_class = models.CharField(max_length=50, help_text="FontAwesome class", blank=True)
    
    def __str__(self):
        return f"{self.song.title} - {self.platform_name}"
