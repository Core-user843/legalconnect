from django.db import models
from django.contrib.auth.models import User


class UserProfile(models.Model):

    ROLE_CHOICES = (
        ('client', 'Client'),
        ('lawyer', 'Lawyer'),
    )

    user = models.OneToOneField(
        User,
        on_delete=models.CASCADE,
        related_name='profile'
    )

    role = models.CharField(
        max_length=20,
        choices=ROLE_CHOICES
    )

    bar_council_number = models.CharField(
        max_length=100,
        blank=True,
        null=True
    )

    is_verified = models.BooleanField(default=False)

    phone = models.CharField(max_length=30, blank=True)
    city = models.CharField(max_length=120, blank=True)

    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"{self.user.username} - {self.role}"