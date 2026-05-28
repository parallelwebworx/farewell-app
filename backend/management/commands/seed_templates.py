from django.core.management.base import BaseCommand
from apps.cards.models import Template


class Command(BaseCommand):
    help = 'Seed initial card templates'

    def handle(self, *args, **options):
        templates = [
            {
                'id': 'warm-floral',
                'name': 'Warm Floral',
                'preview_url': 'https://via.placeholder.com/400x300/f8d7da/71585b?text=Warm+Floral',
                'config_json': {'primary_color': '#71585b', 'accent_color': '#f8d7da', 'font': 'Noto Serif', 'layout': 'floral'},
            },
            {
                'id': 'minimal-serif',
                'name': 'Minimal Serif',
                'preview_url': 'https://via.placeholder.com/400x300/fbf9f5/71585b?text=Minimal+Serif',
                'config_json': {'primary_color': '#71585b', 'accent_color': '#e4e2de', 'font': 'Noto Serif', 'layout': 'minimal'},
            },
            {
                'id': 'ocean-breeze',
                'name': 'Ocean Breeze',
                'preview_url': 'https://via.placeholder.com/400x300/cee0ff/476083?text=Ocean+Breeze',
                'config_json': {'primary_color': '#476083', 'accent_color': '#cee0ff', 'font': 'Plus Jakarta Sans', 'layout': 'ocean'},
            },
            {
                'id': 'sunset-gradient',
                'name': 'Sunset Gradient',
                'preview_url': 'https://via.placeholder.com/400x300/e8def8/71585b?text=Sunset+Gradient',
                'config_json': {'primary_color': '#71585b', 'accent_color': '#e8def8', 'font': 'Noto Serif', 'layout': 'gradient'},
            },
        ]
        created = 0
        for data in templates:
            _, was_created = Template.objects.get_or_create(id=data['id'], defaults=data)
            if was_created:
                created += 1
                self.stdout.write(f"  Created template: {data['name']}")
            else:
                self.stdout.write(f"  Already exists: {data['name']}")
        self.stdout.write(self.style.SUCCESS(f'Done. {created} templates created.'))
