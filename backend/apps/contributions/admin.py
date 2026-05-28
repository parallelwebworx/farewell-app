from django.contrib import admin
from .models import Contribution


@admin.register(Contribution)
class ContributionAdmin(admin.ModelAdmin):
    list_display = ['contributor_name', 'card', 'is_approved', 'media_type', 'created_at']
    list_filter = ['is_approved', 'media_type']
    search_fields = ['contributor_name', 'card__recipient_name']
    readonly_fields = ['id', 'created_at']
    actions = ['approve_selected', 'hide_selected']

    @admin.action(description='Approve selected contributions')
    def approve_selected(self, request, queryset):
        updated = queryset.update(is_approved=True)
        self.message_user(request, f'{updated} contribution(s) approved.')

    @admin.action(description='Hide selected contributions')
    def hide_selected(self, request, queryset):
        updated = queryset.update(is_approved=False)
        self.message_user(request, f'{updated} contribution(s) hidden.')
