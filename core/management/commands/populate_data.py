from django.core.management.base import BaseCommand
from core.models import BandMember, SocialLink
from music.models import Song, PlatformLink
from merch.models import Product
from datetime import date

class Command(BaseCommand):
    help = 'Populates the database with dummy data'

    def handle(self, *args, **kwargs):
        self.stdout.write('Populating data...')

        # Band Members
        # Band Members
        BandMember.objects.update_or_create(name='Antonio Alpa', defaults={'role': 'Vocalista / Solista', 'bio': 'Líder y voz principal.'})
        BandMember.objects.update_or_create(name='Egan Edahi Portillo Picazo', defaults={'role': 'Productor', 'bio': 'El cerebro detrás del sonido.'})
        BandMember.objects.update_or_create(name='Uziel', defaults={'role': 'Integrante', 'bio': ''})

        # Social Links
        SocialLink.objects.update_or_create(platform='tiktok', defaults={'url': 'https://www.tiktok.com/@bandura_oficial', 'icon_class': 'fab fa-tiktok'})
        SocialLink.objects.update_or_create(platform='facebook', defaults={'url': 'https://www.facebook.com/profile.php?id=61579291125717', 'icon_class': 'fab fa-facebook-f'})
        # Keeping others if they exist or removing? User only gave these two. I'll keep the others as dummy or remove if not needed. 
        # Let's just update these two specific ones and maybe leave instagram/youtube as placeholders or remove them if the user didn't provide them.
        # Actually, better to just have what the user gave.
        SocialLink.objects.filter(platform__in=['instagram', 'youtube']).delete() # Remove unused for now if not provided

        # Music
        song, created = Song.objects.get_or_create(title='ETERNOS', release_date=date(2024, 1, 1))
        
        # Clear existing links for this song to avoid duplicates/stale data
        PlatformLink.objects.filter(song=song).delete()

        platforms = [
            ('YouTube Music', 'https://music.youtube.com/channel/UC1pfxxUZXt5KVxeRXS6GgNw', 'fab fa-youtube'),
            ('Spotify', 'https://open.spotify.com/intl-es/artist/3pX5NMJZJuX8HtKp3QBY6W?si=B7ZLCRFASHWdGKB-rzgVxA', 'fab fa-spotify'),
            ('Amazon Music', 'https://music.amazon.com/albums/B0FTBL8SD1', 'fab fa-amazon'),
            ('Apple Music', 'https://music.apple.com/us/album/eternos-single/1843267554', 'fab fa-apple'),
            ('Deezer', 'https://www.deezer.com/es/artist/355047882', 'fas fa-music'),
        ]

        for name, url, icon in platforms:
            PlatformLink.objects.create(song=song, platform_name=name, url=url, icon_class=icon)

        # Merch
        products = [
            ('Camisa Bandura', 250.00, 'Camisa oficial de la banda, 100% algodón.'),
            ('Sudadera Logo', 500.00, 'Sudadera con capucha y logo bordado.'),
            ('Stickers Pack', 50.00, 'Paquete de 5 stickers variados.'),
            ('Vinilo "Eternos"', 450.00, 'Edición limitada en vinilo de nuestro último sencillo.'),
            ('Gorra Bandura', 200.00, 'Gorra ajustable con logo.'),
            ('Póster Tour 2024', 100.00, 'Póster oficial de la gira.'),
            ('Taza Bandura', 150.00, 'Taza de cerámica negra.'),
            ('Llavero Guitarra', 80.00, 'Llavero metálico con forma de guitarra.')
        ]

        for name, price, desc in products:
            Product.objects.get_or_create(
                name=name,
                defaults={'price': price, 'description': desc, 'is_available': True}
            )

        self.stdout.write(self.style.SUCCESS('Data populated successfully!'))
