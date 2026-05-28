from django.core.management.base import BaseCommand
from apps.cards.models import Template


class Command(BaseCommand):
    help = 'Seed initial card templates'

    def handle(self, *args, **options):
        templates = [
            {
                'id': 'warm-floral',
                'name': 'Warm Floral',
                'preview_url': 'https://images.unsplash.com/photo-1490750967868-88df5691cc5d?w=600&h=800&fit=crop',
                'config_json': {'primary_color': '#71585b', 'accent_color': '#f8d7da', 'font': 'Noto Serif', 'layout': 'floral'},
            },
            {
                'id': 'minimal-serif',
                'name': 'Minimal Serif',
                'preview_url': 'https://images.unsplash.com/photo-1513542789411-b6a5d4f31634?w=600&h=800&fit=crop',
                'config_json': {'primary_color': '#71585b', 'accent_color': '#e4e2de', 'font': 'Noto Serif', 'layout': 'minimal'},
            },
            {
                'id': 'ocean-breeze',
                'name': 'Ocean Breeze',
                'preview_url': 'https://images.unsplash.com/photo-1505118380757-91f5f5632de0?w=600&h=800&fit=crop',
                'config_json': {'primary_color': '#476083', 'accent_color': '#cee0ff', 'font': 'Plus Jakarta Sans', 'layout': 'ocean'},
            },
            {
                'id': 'sunset-gradient',
                'name': 'Sunset Gradient',
                'preview_url': 'https://images.unsplash.com/photo-1519681393784-d120267933ba?w=600&h=800&fit=crop',
                'config_json': {'primary_color': '#71585b', 'accent_color': '#e8def8', 'font': 'Noto Serif', 'layout': 'gradient'},
            },
            {
                'id': 'golden-hour',
                'name': 'Golden Hour',
                'preview_url': 'https://images.unsplash.com/photo-1470252649378-9c29740c9fa8?w=600&h=800&fit=crop',
                'config_json': {'primary_color': '#785900', 'accent_color': '#fde68a', 'font': 'Noto Serif', 'layout': 'golden'},
            },
            {
                'id': 'forest-calm',
                'name': 'Forest Calm',
                'preview_url': 'https://images.unsplash.com/photo-1448375240586-882707db888b?w=600&h=800&fit=crop',
                'config_json': {'primary_color': '#2d5016', 'accent_color': '#d1fae5', 'font': 'Plus Jakarta Sans', 'layout': 'forest'},
            },
        ]
        created = updated = 0
        for data in templates:
            obj, was_created = Template.objects.get_or_create(id=data['id'], defaults=data)
            if was_created:
                created += 1
                self.stdout.write(f"  Created: {data['name']}")
            else:
                for field, value in data.items():
                    setattr(obj, field, value)
                obj.save()
                updated += 1
                self.stdout.write(f"  Updated: {data['name']}")
        self.stdout.write(self.style.SUCCESS(f'Done. {created} created, {updated} updated.'))
