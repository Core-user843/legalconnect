from django.contrib import admin

from .models import UserProfile


@admin.register(UserProfile)
class UserProfileAdmin(admin.ModelAdmin):
    list_display = ("user", "role", "bar_council_number", "is_verified", "city", "created_at")
    list_filter = ("role", "is_verified")
    search_fields = ("user__username", "user__email", "bar_council_number")