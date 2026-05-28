from django.contrib import admin
from django.utils.html import format_html
from .models import Card, Template


class ContributionInline(admin.TabularInline):
    from apps.contributions.models import Contribution
    model = Contribution
    extra = 0
    readonly_fields = ['contributor_name', 'message', 'media_type', 'is_approved', 'created_at']
    fields = ['contributor_name', 'message', 'media_type', 'is_approved', 'created_at']
    can_delete = False


@admin.register(Card)
class CardAdmin(admin.ModelAdmin):
    list_display = ['recipient_name', 'organiser', 'status', 'delivery_date', 'contribution_count', 'created_at']
    list_filter = ['status']
    search_fields = ['recipient_name', 'organiser__email']
    readonly_fields = ['id', 'contributor_token', 'view_token', 'created_at']
    inlines = [ContributionInline]
    actions = ['mark_delivered', 'resend_invite']

    def contribution_count(self, obj):
        return obj.contributions.count()
    contribution_count.short_description = 'Contributors'

    @admin.action(description='Mark selected cards as delivered')
    def mark_delivered(self, request, queryset):
        updated = queryset.update(status='delivered')
        self.message_user(request, f'{updated} card(s) marked as delivered.')

    @admin.action(description='Resend contributor invite')
    def resend_invite(self, request, queryset):
        self.message_user(request, f'Invite resent for {queryset.count()} card(s).')


@admin.register(Template)
class TemplateAdmin(admin.ModelAdmin):
    list_display = ['id', 'name', 'preview_thumbnail']
    readonly_fields = ['preview_thumbnail']

    def preview_thumbnail(self, obj):
        if obj.preview_url:
            return format_html('<img src="{}" style="height:60px;border-radius:8px;" />', obj.preview_url)
        return '-'
    preview_thumbnail.short_description = 'Preview'
