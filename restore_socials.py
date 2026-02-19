import os
import django

os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'bandura_project.settings')
django.setup()

from core.models import SocialLink

links_to_add = [
    {
        "platform": "facebook",
        "url": "https://www.facebook.com/banduraoficial", # Assuming generic URL, can update later
        "icon_class": "fab fa-facebook"
    },
    {
        "platform": "tiktok",
        "url": "https://www.tiktok.com/@banduraoficial", # Assuming generic URL, can update later
        "icon_class": "fab fa-tiktok"
    }
]

for link_data in links_to_add:
    link, created = SocialLink.objects.get_or_create(
        platform=link_data["platform"],
        defaults={
            "url": link_data["url"],
            "icon_class": link_data["icon_class"]
        }
    )
    if created:
        print(f"Created link for {link_data['platform']}")
    else:
        print(f"Link for {link_data['platform']} already exists.")
